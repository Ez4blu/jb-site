---
title: "Cloudflare Tunnel: đưa web homelab ra Internet mà không mở port"
description: "Public một dịch vụ trong homelab mà không port forwarding, không lộ IP nhà."
date: 2026-12-15
lang: vi
category: network
tags: [network, homelab]
translationKey: cloudflare-tunnel
draft: true
---

> **Bài mẫu.** Đây là khung bài để bạn xem bố cục. Khi làm thật trên homelab, viết lại theo những gì bạn đã chạy, rồi đổi `draft: true` thành `draft: false`.

## Bối cảnh

Mình muốn mở trang trạng thái Uptime Kuma trên homelab cho người khác xem, nhưng không muốn mở port trên router nhà hay để lộ IP nhà.

## Cách hoạt động

`cloudflared` chạy trong homelab và tự mở kết nối **ra ngoài** tới Cloudflare. Người dùng gọi vào domain, Cloudflare chuyển request ngược qua đường hầm đó tới dịch vụ trong lab. Router không cần mở port nào.

```text
Người xem → Cloudflare ⇠ tunnel ⇠ cloudflared (homelab) → localhost:3001
```

## Các bước

```bash
# 1. Đăng nhập và tạo tunnel
cloudflared tunnel login
cloudflared tunnel create homelab

# 2. Trỏ subdomain về tunnel
cloudflared tunnel route dns homelab status.example.com

# 3. Chạy cloudflared như một service
sudo cloudflared service install
```

File `config.yml` khai báo subdomain nào đi tới dịch vụ nào:

```yaml
tunnel: homelab
credentials-file: /root/.cloudflared/<TUNNEL_ID>.json
ingress:
  - hostname: status.example.com
    service: http://localhost:3001
  - service: http_status:404
```

> **Lưu ý khi viết bài:** thay IP, hostname, domain thật bằng placeholder. Không bao giờ đăng file credentials hay token của tunnel.

## Mình học được gì

- Outbound tunnel thay cho port forwarding nên bề mặt tấn công nhỏ hơn.
- Ingress rule cuối cùng phải là catch-all, thiếu là cloudflared báo lỗi.
- Chạy dưới dạng service để tunnel tự lên lại khi PC khởi động lại.
