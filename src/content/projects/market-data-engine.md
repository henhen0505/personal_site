---
title: "Market Data Engine"
summary: "C++ parser for the NASDAQ ITCH 5.0 binary protocol that rebuilds limit order books for 5 symbols, with a threaded v2 pipeline joined by a lock-free SPSC ring buffer."
tags: ["C++17", "MySQL", "GoogleTest", "NASDAQ ITCH 5.0", "CMake", "vcpkg"]
github: "https://github.com/henhen0505/nasdaq-itch-orderbook"
status: "v1 complete, v2 in progress"
period: "May 2026 – Present"
domains: ["Backend", "Data", "Systems"]
order: 0.9
---

## What it does

Parses the NASDAQ ITCH 5.0 binary protocol feed, reconstructs limit order books and persists
the results into MySQL for analytics queries. Built with C++17, CMake and vcpkg;
mysql-connector-cpp for the persistence layer.

## v1: parser and persistence (`main`)

A single-threaded C++ parser reads a real ITCH 5.0 sample and keeps **55,748** messages (the
Stock Directory plus every book-changing message for **5** symbols) to rebuild their order
books. The whole-file scan, including reading the file into memory, runs at about
**550 MB/sec** on one Windows machine. That is a file-scan rate, not decode throughput.

A MySQL persistence layer handles batch ingestion and order-book snapshot capture. Six
analytics queries run over the tick data: VWAP, rolling volatility, bid-ask spread and depth,
order-to-trade ratio, and volume profile.

**61** GoogleTest cases: **45** offline (parser, order-book reconstruction, message handling)
and **16** that need a live MySQL instance (persistence layer, analytics queries).

## v2: threaded pipeline (`v2-concurrency` branch)

Parsing and book updates run on separate threads joined by a lock-free single-producer,
single-consumer ring buffer. After warmup, the consumer thread makes **zero** heap allocations
across the remaining 46,801 messages. The program as a whole still allocates about 33 times,
all outside that steady window.

The branch also adds a MoldUDP64 receiver, checked against NASDAQ's MoldUDP64 v1.00
specification. That check found two mismatches, both fixed: the retransmit server now answers
one packet per request, and a session change halts the receiver instead of resetting it. It
has only been tested against an in-memory server, with no multicast.

## What didn't work

At this data volume the threaded pipeline never measurably beat the single-threaded run: 0.066
s vs 0.073 s over 3 runs, about two standard deviations apart, which is suggestive but not
established. The next step is retesting on a much larger feed, where the extra thread has more
work to overlap.
