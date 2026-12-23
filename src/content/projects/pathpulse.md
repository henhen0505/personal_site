---
title: "PathPulse"
summary: "eBPF TCP observability agent: 4 kernel hooks in C feed a Go daemon that ranks unhealthy workload-to-destination paths without application changes."
tags: ["C", "Go", "eBPF (CO-RE)", "Linux", "PostgreSQL"]
github: "https://github.com/henhen0505/pathpulse"
status: "v0.9.0-rc1"
period: "August 2026 – Present"
domains: ["Systems", "Backend"]
order: 0.5
---

## What it does

A Linux TCP flight recorder. Kernel-side eBPF probes observe outbound TCP connection
lifecycle and retransmission signals, tag each connection with the process that called
`connect()`, and a Go daemon aggregates them into a workload-to-destination health view,
without touching application code.

The north-star question: when a service starts timing out, can an operator identify within
one minute which workload is affected, which destination degraded, and whether the evidence
is failed establishment, slow establishment, or retransmission activity?

The local agent runs as a resident daemon with `doctor`, `live` and `top` subcommands. An
optional collector stores interval summaries in PostgreSQL behind a read-only dashboard.

## Kernel hooks

**4** eBPF attach points: `fentry` and `fexit` on `tcp_v4_connect`, and `tp_btf` on
`inet_sock_set_state` and `tcp_retransmit_skb`. Written in C against CO-RE (Compile Once,
Run Everywhere), so the probes load on any kernel with BTF support without per-kernel header
rebuilds.

## State machine

The hooks race each other, so a lock-free atomic state machine decides which one records the
outcome. It commits at most one outcome per tracked connection. The guarantee is tested
exhaustively over every hook-firing order, against a Go model of the state machine rather
than the BPF code itself. It is not exactly-once delivery: if the ring buffer is full, the
outcome is dropped once and counted, never retried.

## Bugs found

- **Null local address.** The connect `fentry` fires before the kernel assigns the socket's
  local address. Fixed by splitting capture: `fentry` reads the remote address,
  `fexit` reads the local one.
- **Wrong process during startup.** Connections opened while the agent was still attaching
  could be credited to a process that had already exited. Fixed by attaching the `fentry`
  hook last.
- **Stale entries on recycled sockets.** When the kernel skipped a state-change hook, its
  tracking entry was never cleaned up, and a later socket at the same address could inherit
  it. Entries are now tagged with socket cookies, so a recycled socket never picks up an old
  entry.

## Testing

- **1,000+** Go test functions.
- A `tc netem` fault lab injects **150 ms** delay and **50%** loss, and CI checks on every
  pull request that the agent detects both faults.

## Security

- Agent-to-collector ingest uses **TLS 1.2+** and rotatable **256-bit** bearer tokens stored
  only as **SHA-256** hashes, so a database leak exposes no usable token.
- The systemd unit runs the daemon with only `CAP_BPF` and `CAP_PERFMON` and a syscall
  allowlist, never as root.

## Limitations

- **Overhead is not measured yet.** The benchmark protocol is written and pre-registered,
  but it has not run on the benchmark VM, so there are no CPU, memory or event-loss numbers.
- IPv4 only. Process attribution has been tested on WSL2 over loopback, not on a real VM or
  network.
