Dưới đây là phiên bản **OpenSpec chi tiết mở rộng** của tôi dựa trên bản bạn cung cấp, với các phần được đào sâu: mô tả chi tiết từng service, event storming đầy đủ, database schema cho mọi service, API contracts chi tiết, message contracts, non-functional requirements có thể đo lường được, và kế hoạch triển khai cụ thể.

---

# OPENSPEC – HỆ THỐNG BILLING & CSKH CHO CÔNG TY CẤP NƯỚC BÌNH DƯƠNG (BIWASE) – PHIÊN BẢN CHI TIẾT MỞ RỘNG

**Phiên bản:** 2.0 (Detailed)  
**Ngày:** 17/04/2026  
**Tác giả:** Nhóm phân tích & kiến trúc  
**Tình trạng:** Đã phê duyệt cho giai đoạn phát triển 1

---

## Mục lục
1. Giới thiệu và phạm vi
2. Yêu cầu chức năng chi tiết (theo từng service)
3. Yêu cầu phi chức năng (kèm chỉ tiêu đo lường)
4. Use Cases mở rộng (kèm luồng phụ và exception handling)
5. Kiến trúc hệ thống chi tiết
6. API Contracts (OpenAPI 3.0 – đầy đủ)
7. Database Schema (cho 7 service)
8. Message Contracts (RabbitMQ – tất cả event)
9. Triển khai & DevOps (Docker + K8s + CI/CD)
10. Bảo mật & Tuân thủ (chi tiết RBAC, mã hóa, audit)
11. Kế hoạch kiểm thử (kèm tiêu chí pass/fail)
12. Vận hành & Disaster Recovery (SLA, RPO, RTO)
13. Phụ lục kỹ thuật (GA/PSO tham số, sizing)

---

## 1. Giới thiệu và phạm vi

### 1.1. Mục tiêu chiến lược
- **Số hóa 100% quy trình lập hóa đơn và thanh toán** trong vòng 6 tháng sau khi hệ thống đi vào hoạt động.
- **Giảm 70% thời gian xử lý sự cố bể ống** nhờ tối ưu lộ trình và phân công tự động.
- **Tăng tỷ lệ thanh toán đúng hạn** từ 75% lên 90% nhờ đa kênh thanh toán và nhắc hẹn tự động.
- **Cắt giảm 50% chi phí vận hành ghi chỉ số** bằng app di động thay thế sổ sách giấy.

### 1.2. Phạm vi chi tiết
- **Giai đoạn 1 (MVP +):** Tất cả module trong spec, nhưng chưa tích hợp IoT đồng hồ thông minh (sẽ giai đoạn 2). Hỗ trợ offline cho ghi chỉ số tối đa 2 ngày.
- **Giai đoạn 2 (tương lai):** Tích hợp ERP, kho vật tư, đồng hồ IoT, AI dự báo sản lượng.

### 1.3. Các bên liên quan và trách nhiệm
| Bên liên quan | Trách nhiệm chính |
|---------------|-------------------|
| Khách hàng dân cư | Tra cứu, thanh toán, báo sự cố |
| Khách hàng doanh nghiệp | Xuất hóa đơn GTGT, thanh toán qua chuyển khoản |
| Nhân viên ghi số | Nhập chỉ số, chụp ảnh đồng hồ khi bất thường |
| Tổng đài CSKH | Xử lý ticket qua điện thoại, hỗ trợ người cao tuổi |
| Kỹ thuật viên sửa chữa | Nhận lệnh, cập nhật trạng thái, chụp ảnh nghiệm thu |
| Quản trị hệ thống BIWASE | Giám sát, backup, phân quyền |
| Đối tác thanh toán | MoMo, VNPAY, Vietcombank (thu hộ) |

---

## 2. Yêu cầu chức năng chi tiết (Functional Requirements)

### 2.1. Customer Service (Chi tiết)
| ID | Yêu cầu | Acceptance Criteria |
|----|---------|----------------------|
| CUS-01 | Tạo khách hàng | Các trường bắt buộc: code (tự sinh nếu không nhập), name, phone hoặc email. Code duy nhất toàn hệ thống. |
| CUS-02 | Tìm kiếm khách hàng | Hỗ trợ tìm theo: code, phone, email, address (partial match). Phân trang, sort theo tên hoặc ngày tạo. |
| CUS-03 | Liên kết nhiều đồng hồ | Một KH có thể có nhiều địa chỉ sử dụng nước (ví dụ: nhà riêng, nhà cho thuê). Mỗi đồng hồ có một contract riêng. |
| CUS-04 | Lịch sử thay đổi | Bảng `customer_audit_log` ghi lại old_value, new_value, changed_by, changed_at. |
| CUS-05 | Phân loại KH | `residential`: 4 bậc, `administrative`: 2 bậc, `industrial`: 1 bậc, `business`: 3 bậc. |

### 2.2. Meter Service (Chi tiết)
| ID | Yêu cầu | Acceptance Criteria |
|----|---------|----------------------|
| MET-01 | Nhập chỉ số offline | App lưu tối đa 2000 bản ghi khi mất mạng, đồng bộ khi có mạng (có cơ chế retry và conflict resolution). |
| MET-02 | Phát hiện bất thường | Cảnh báo nếu: (new_index - old_index) > avg_3months * 2.0 HOẶC new_index < old_index. Yêu cầu xác nhận bằng ảnh chụp. |
| MET-03 | Lưu trữ lịch sử | Mỗi tháng một bản ghi, cho phép truy xuất API `/meters/{id}/history?from=YYYY-MM&to=YYYY-MM`. |
| MET-04 | Tích hợp IoT (phase 2) | Endpoint `/iot/reading` nhận MQTT từ gateway, xác thực bằng API key. |

### 2.3. Pricing Service (Chi tiết)
| ID | Yêu cầu | Acceptance Criteria |
|----|---------|----------------------|
| PRI-01 | Bảng giá bậc thang | Lưu dạng JSON: `{"tiers": [{"from":0,"to":10,"price":5500}, ...], "effective_from": "2026-01-01", "effective_to": null}`. |
| PRI-02 | Cập nhật giá | Khi cập nhật, hệ thống tạo bản ghi mới, không xóa bản cũ. Áp dụng cho hóa đơn có `month >= effective_from`. |
| PRI-03 | Giá theo loại KH | Mỗi `customer_type` có một bảng giá riêng. |
| PRI-04 | Phí, thuế | `env_fee_percent` (10% tiền nước), `vat_percent` (8% trên tiền nước+phí). Có thể cấu hình riêng. |

### 2.4. Billing Service (Chi tiết)
| ID | Yêu cầu | Acceptance Criteria |
|----|---------|----------------------|
| BIL-01 | Tạo hóa đơn hàng tháng | Job chạy lúc 00:00 ngày 25 mỗi tháng. Chỉ tạo cho KH có chỉ số mới trong tháng đó. |
| BIL-02 | Nội dung hóa đơn | Phải có: chỉ số cũ, mới, sản lượng từng bậc, tổng tiền nước, phí môi trường, VAT, tổng cộng, hạn thanh toán (ngày 10 tháng sau). |
| BIL-03 | Điều chỉnh hóa đơn | Hỗ trợ hóa đơn điều chỉnh (credit note) với lý do. Số tiền điều chỉnh được cộng trừ vào hóa đơn kỳ tiếp theo hoặc hoàn tiền. |
| BIL-04 | Gửi thông báo | Gửi email/SMS khi hóa đơn mới được tạo, 3 ngày trước hạn, 1 ngày sau quá hạn. |
| BIL-05 | Trạng thái | `draft` → `published` → `partial_paid` → `paid` → `overdue` → `cancelled`. |

### 2.5. Payment Service (Chi tiết)
| ID | Yêu cầu | Acceptance Criteria |
|----|---------|----------------------|
| PAY-01 | Tích hợp MoMo | Sử dụng MoMo API v2 (sandbox: `https://test-payment.momo.vn`). Hỗ trợ thanh toán QR và app. |
| PAY-02 | Tích hợp VNPAY | Sử dụng VNPAY hash hmac_sha512. Redirect URL và IPN URL. |
| PAY-03 | Thanh toán một phần | Cho phép nhập số tiền muốn thanh toán (>= 50,000 VND). Số dư còn lại chuyển thành hóa đơn mới. |
| PAY-04 | Webhook xử lý | Endpoint `/payment/webhook/momo` và `/payment/webhook/vnpay`. Xác thực chữ ký. Cập nhật trạng thái trong DB. |
| PAY-05 | Thử lại | Nếu webhook thất bại (HTTP 5xx), retry sau 5, 30, 120 giây. Nếu cả 3 lần thất bại, đưa vào dead letter queue và báo admin. |
| PAY-06 | Lịch sử giao dịch | Lưu: request_id, amount, payment_method, status, gateway_response (JSON), created_at. |

### 2.6. Support Service (Chi tiết)
| ID | Yêu cầu | Acceptance Criteria |
|----|---------|----------------------|
| SUP-01 | Gửi yêu cầu | Khách hàng không cần đăng nhập vẫn gửi được (có captcha). Bắt buộc có: loại sự cố, mô tả, ảnh chụp (tối đa 5 ảnh). |
| SUP-02 | Phân loại tự động | Dùng rule-based: nếu title chứa "bể" hoặc "vỡ" → `leak`, nếu chứa "hóa đơn" → `billing`, nếu "áp lực" → `pressure`. |
| SUP-03 | Gán cho chi nhánh | Dựa trên GPS, tìm chi nhánh gần nhất (khoảng cách < 5km). Nếu không tìm thấy, gán cho chi nhánh trung tâm. |
| SUP-04 | Kỹ thuật viên nhận lệnh | App hiển thị danh sách ticket chưa nhận trong phạm vi 10km. Kỹ thuật viên bấm "Nhận" → hệ thống lock ticket 30 phút. |
| SUP-05 | SLA | `leak`: phản hồi 2h, xử lý 24h. `billing`: phản hồi 8h, xử lý 48h. `pressure`: phản hồi 4h, xử lý 72h. |
| SUP-06 | Đánh giá | Sau khi ticket resolved, gửi SMS/email link đánh giá 1-5 sao. |

### 2.7. Routing Optimizer Service (Chi tiết)
| ID | Yêu cầu | Acceptance Criteria |
|----|---------|----------------------|
| ROU-01 | Nhận danh sách điểm | Input: `start_location` (lat,lng), `waypoints` [{id, lat, lng}]. Tối đa 200 waypoints (giới hạn thời gian tính). |
| ROU-02 | GA | Dùng `DEAP` hoặc `pymoo`. Trả về thứ tự tối ưu và tổng khoảng cách (Haversine formula). |
| ROU-03 | PSO | Dùng cho n < 30. Mỗi particle là một permutation, cập nhật vận tốc bằng swap sequence. |
| ROU-04 | Cấu hình tham số | API cho phép gửi `ga_params` hoặc `pso_params`. Nếu không, dùng mặc định: pop_size=200, generations=500, cx_prob=0.8, mut_prob=0.02. |
| ROU-05 | Cache | Kết quả tối ưu cho cùng bộ điểm (có thứ tự) được cache trong Redis TTL 1 giờ. |

---

## 3. Yêu cầu phi chức năng (kèm chỉ tiêu đo lường)

| Nhóm | Yêu cầu | Chỉ tiêu đo lường | Công cụ đo |
|------|---------|-------------------|-------------|
| **Hiệu năng** | API p95 latency | < 200ms (trừ routing) | Prometheus + Grafana |
| | Routing API p95 | < 2s cho 100 điểm | Custom metric |
| | Throughput | 1000 req/s cho payment (peak) | k6 |
| | Concurrent users | 5000 người dùng đồng thời trên web | k6 |
| **Độ sẵn sàng** | Uptime | 99.9% (cho phép 43 phút downtime/tháng) | Uptime Robot |
| | Planned maintenance | Tối đa 8h/năm, thông báo 7 ngày | Lịch bảo trì |
| **Khả năng mở rộng** | Horizontal scaling | HPA: thêm pod khi CPU > 70% hoặc memory > 80% | K8s HPA |
| | Database scaling | Read replica cho báo cáo, write master | Cloud SQL |
| **Bảo mật** | Xác thực | JWT hết hạn 1h, refresh token 7 ngày, lưu refresh token trong DB có blacklist | JWT library |
| | Phân quyền | RBAC: 4 roles (admin, staff, technician, customer) | FastAPI Depends |
| | Mã hóa | CMND, số tài khoản: AES-256-CBC, key từ KMS (Google Cloud KMS) | cryptography |
| | TLS | TLS 1.3, cert tự động gia hạn | cert-manager |
| **Độ tin cậy** | Event delivery | At-least-once, deduplication bằng idempotency key | RabbitMQ + Redis |
| | Backup | PostgreSQL backup mỗi 6h, lưu 30 ngày | Cloud SQL scheduled backup |
| | RPO | ≤ 15 phút | Google Cloud |
| | RTO | ≤ 2 giờ | DR runbook |
| **Khả năng kiểm tra** | Logging | ELK: log level info cho business events, debug cho dev. Log retention 90 ngày | Filebeat + Elasticsearch |
| | Monitoring | 20+ dashboard, alert qua PagerDuty và email | Grafana + Alertmanager |
| **Khả dụng** | Web | Chrome, Edge (2 phiên bản gần nhất), Safari 14+ | BrowserStack |
| | Mobile | Responsive, PWA có thể cài đặt, hoạt động offline cơ bản | Lighthouse score > 90 |

---

## 4. Use Cases mở rộng (kèm luồng phụ và exception handling)

### UC-01: Tra cứu và thanh toán hóa đơn (Chi tiết)
**Actor:** Khách hàng  
**Precondition:** Có mã KH hoặc số điện thoại đã đăng ký.  
**Main flow:**
1. KH nhập `customer_code` hoặc `phone` vào ô tìm kiếm.
2. Hệ thống gửi OTP qua SMS đến số điện thoại đã đăng ký (nếu chưa đăng nhập).
3. KH nhập OTP → token tạm thời (30 phút).
4. Hiển thị danh sách hóa đơn chưa thanh toán, kèm tổng số tiền cần thanh toán.
5. KH chọn 1 hoặc nhiều hóa đơn → bấm "Thanh toán".
6. Hệ thống tạo `payment_request_id` (UUID) và redirect đến MoMo/VNPAY với URL callback.
7. KH xác nhận trên app ngân hàng/MoMo.
8. Gateway gửi webhook đến `/payment/webhook/{provider}`.
9. Payment service cập nhật trạng thái hóa đơn thành `paid`, ghi nhận giao dịch.
10. Gửi email xác nhận thanh toán kèm mã giao dịch.

**Alternative flows:**
- **A1:** Không tìm thấy KH → thông báo lỗi, yêu cầu nhập lại.
- **A2:** OTP sai 3 lần → khóa 15 phút.
- **A3:** Thanh toán thất bại do số dư không đủ → redirect về trang thất bại, ghi log, không cập nhật.
- **A4:** Webhook không đến sau 5 phút → Payment service gọi API query transaction từ gateway để cập nhật trạng thái (cron job mỗi giờ).

### UC-02: Ghi chỉ số đồng hồ (có offline)
**Actor:** Nhân viên ghi số  
**Precondition:** Đã đăng nhập app, có danh sách khu vực được phân công.  
**Main flow:**
1. Nhân viên chọn "Bắt đầu ca ghi số" → app tải danh sách khách hàng (tối đa 500) cùng lộ trình tối ưu từ Routing Optimizer.
2. Tại mỗi điểm, nhân viên nhập `new_index`, app hiển thị `old_index` từ tháng trước.
3. Nếu `new_index` < `old_index`, app cảnh báo đỏ, yêu cầu nhập lại hoặc chụp ảnh.
4. Nhân viên chụp ảnh đồng hồ (nếu cảnh báo), ảnh được nén và lưu local.
5. Lưu bản ghi vào SQLite local (offline first).
6. Cuối ca, nhân viên bấm "Đồng bộ" → app gửi batch lên Meter Service (có retry).
7. Meter service validate: nếu phát hiện conflict (ví dụ: nhân viên khác đã ghi sau đó), trả về lỗi và yêu cầu giải quyết thủ công.

**Exception handling:**
- Mất mạng hoàn toàn → vẫn ghi được tối đa 2000 chỉ số. Khi có mạng, tự động đồng bộ nền.
- Ảnh quá lớn (>5MB) → tự động resize xuống 1080p.
- Dữ liệu đồng bộ lỗi (HTTP 400) → hiển thị lỗi cụ thể (ví dụ: "chỉ số không hợp lệ") để nhân viên sửa.

### UC-03: Báo sự cố bể ống (có tối ưu lộ trình)
**Actor:** Khách hàng  
**Main flow:**
1. KH mở app → chọn "Báo sự cố" → chọn loại "Bể ống".
2. Tự động lấy GPS (nếu KH đồng ý). KH có thể sửa vị trí trên bản đồ.
3. Tải lên tối đa 3 ảnh, mô tả ngắn.
4. Support service tạo ticket, gán `priority=high`.
5. Hệ thống tìm kỹ thuật viên online gần nhất (trong bán kính 5km) và gửi push notification.
6. Nếu không có ai nhận sau 5 phút, mở rộng bán kính lên 10km, sau 15 phút thì gán cho đội trực chi nhánh.
7. Kỹ thuật viên nhận ticket → cập nhật "Đang xử lý", hệ thống gửi SMS cho KH: "Kỹ thuật viên [tên] sẽ đến trong 30 phút".
8. Sau khi sửa xong, kỹ thuật viên chụp ảnh nghiệm thu, cập nhật "Hoàn thành".
9. KH nhận thông báo, có thể đánh giá 1-5 sao.

**Alternative flows:**
- **A1:** KH không có GPS → yêu cầu nhập địa chỉ text, geocode bằng Google Maps API.
- **A2:** Ticket chưa được nhận sau 1h → tự động escalate lên quản lý chi nhánh qua SMS.

---

## 5. Kiến trúc hệ thống chi tiết

### 5.1. Biểu đồ component và luồng dữ liệu

```
[Client Web]    [Mobile App]
     |                |
     +------+---------+
            |
    [API Gateway: Kong]
            |
    [Auth Service (JWT)] (có thể tách hoặc dùng FastAPI Depends)
            |
    [Service Mesh (Istio) - tùy chọn cho trace và retry]
            |
   +--------+--------+--------+--------+---------+
   |        |        |        |        |         |
Customer Meter  Pricing Billing Payment Support Routing
   |        |        |        |        |         |
   +--------+--------+--------+--------+---------+
            |
    [Message Broker: RabbitMQ Cluster]
            |
    [Event Sink: Logstash -> Elasticsearch (cho audit)]
            |
    [Database per service: PostgreSQL 15 + Redis Cache]
```

### 5.2. Luồng sự kiện (Event Storming mở rộng)

**Domain events chính:**
1. `customer.created` → Customer Service
2. `meter.reading.submitted` → Meter → Billing
3. `pricing.updated` → Pricing → Billing (cập nhật cách tính)
4. `billing.bill_created` → Billing → Customer (thông báo), Payment (để chờ thanh toán)
5. `payment.initiated` → Payment → Billing (đánh dấu đang thanh toán)
6. `payment.completed` → Payment → Billing (cập nhật paid), Support (nếu có ticket liên quan)
7. `ticket.created` → Support → Routing (tối ưu lộ trình sửa chữa)
8. `ticket.resolved` → Support → Customer (đánh giá)

**Saga pattern cho thanh toán:**
- Bước 1: Payment service tạo transaction (status=pending)
- Bước 2: Gọi gateway → thành công → cập nhật status=success, publish `payment.completed`
- Nếu thất bại → cập nhật status=failed, publish `payment.failed`, Billing service không đổi trạng thái.

### 5.3. API Gateway cấu hình Kong

**Routes và plugins:**
```yaml
services:
  - name: customer-service
    url: http://customer-service:8000
    routes:
      - name: customer-routes
        paths: /api/customers
    plugins:
      - name: jwt
      - name: rate-limiting
        config: { minute: 100, hour: 1000 }
  - name: billing-service
    url: http://billing-service:8000
    routes:
      - name: billing-routes
        paths: /api/bills
    plugins:
      - name: jwt
      - name: cors
```

**Rate limiting cụ thể:**
- Customer: 100 req/phút
- Thanh toán webhook: không giới hạn (để tránh drop)
- Routing: 10 req/phút (tốn tài nguyên)

---

## 6. API Contracts (OpenAPI 3.0 – đầy đủ)

### 6.1. Customer Service – Endpoints

```yaml
openapi: 3.0.0
info:
  title: Customer Service API
  version: 1.0.0
paths:
  /customers:
    post:
      summary: Tạo khách hàng mới
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [name, phone]
              properties:
                code: { type: string, example: "KH001234" }
                name: { type: string, example: "Nguyễn Văn A" }
                phone: { type: string, pattern: "^0[0-9]{9}$" }
                email: { type: string, format: email }
                address: { type: string }
                customer_type: { type: string, enum: [residential, administrative, industrial, business], default: residential }
      responses:
        201:
          description: Created
          content:
            application/json:
              schema:
                type: object
                properties:
                  id: { type: string, format: uuid }
                  code: { type: string }
                  created_at: { type: string, format: date-time }
    get:
      summary: Tìm kiếm khách hàng
      parameters:
        - name: q
          in: query
          schema: { type: string }
          description: Tìm theo code, phone, email, address
        - name: page
          in: query
          schema: { type: integer, default: 1 }
        - name: size
          in: query
          schema: { type: integer, default: 20 }
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  items: { type: array, items: { $ref: "#/components/schemas/Customer" } }
                  total: { type: integer }
  /customers/{id}/meters:
    get:
      summary: Lấy danh sách đồng hồ của khách hàng
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: string, format: uuid }
      responses:
        200:
          description: OK
components:
  schemas:
    Customer:
      type: object
      properties:
        id: { type: string, format: uuid }
        code: { type: string }
        name: { type: string }
        phone: { type: string }
        email: { type: string }
        customer_type: { type: string }
```

### 6.2. Billing Service – Lấy hóa đơn chi tiết

```yaml
paths:
  /bills:
    get:
      parameters:
        - name: customer_code
          in: query
          required: true
          schema: { type: string }
        - name: month
          in: query
          schema: { type: string, pattern: "^[0-9]{4}-[0-9]{2}$", example: "2026-03" }
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: "#/components/schemas/Bill"
components:
  schemas:
    Bill:
      type: object
      properties:
        bill_id: { type: string, format: uuid }
        customer_code: { type: string }
        month: { type: string, format: date }
        old_index: { type: integer }
        new_index: { type: integer }
        consumption: { type: integer }
        tiers:
          type: array
          items:
            type: object
            properties:
              from: { type: integer }
              to: { type: integer }
              price: { type: integer }
              amount: { type: integer }
        total_water: { type: integer }
        environment_fee: { type: integer }
        vat: { type: integer }
        grand_total: { type: integer }
        due_date: { type: string, format: date }
        status: { type: string, enum: [unpaid, paid, overdue, cancelled] }
```

### 6.3. Routing Optimizer – Tối ưu lộ trình

```yaml
paths:
  /optimize:
    post:
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [start_location, waypoints]
              properties:
                start_location:
                  type: object
                  properties:
                    lat: { type: number, format: double }
                    lng: { type: number, format: double }
                waypoints:
                  type: array
                  minItems: 2
                  maxItems: 200
                  items:
                    type: object
                    properties:
                      id: { type: string }
                      lat: { type: number }
                      lng: { type: number }
                algorithm: { type: string, enum: [ga, pso], default: ga }
                ga_params:
                  type: object
                  properties:
                    pop_size: { type: integer, default: 200 }
                    generations: { type: integer, default: 500 }
                    cx_prob: { type: number, default: 0.8 }
                    mut_prob: { type: number, default: 0.02 }
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  optimized_order: { type: array, items: { type: string } }
                  total_distance_km: { type: number }
                  execution_time_ms: { type: integer }
```

---

## 7. Database Schema (PostgreSQL cho mỗi service)

### 7.1. Customer Service Database: `customer_db`

**Bảng `customers`:**
```sql
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    ward VARCHAR(100),
    district VARCHAR(100),
    city VARCHAR(100) DEFAULT 'Bình Dương',
    phone VARCHAR(15) NOT NULL,
    email VARCHAR(255),
    customer_type VARCHAR(20) NOT NULL DEFAULT 'residential',
    encrypted_identity_no TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_customers_phone ON customers(phone);
CREATE INDEX idx_customers_code ON customers(code);
```

**Bảng `customer_audit_log`:**
```sql
CREATE TABLE customer_audit_log (
    id BIGSERIAL PRIMARY KEY,
    customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    field_name VARCHAR(50) NOT NULL,
    old_value TEXT,
    new_value TEXT,
    changed_by UUID NOT NULL,
    changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### 7.2. Meter Service Database: `meter_db`

**Bảng `meters`:**
```sql
CREATE TABLE meters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL,
    meter_code VARCHAR(50) UNIQUE NOT NULL,
    location_description TEXT,
    initial_index INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

**Bảng `meter_readings`:**
```sql
CREATE TABLE meter_readings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    meter_id UUID NOT NULL REFERENCES meters(id),
    reading_month DATE NOT NULL, -- always first day of month
    old_index INTEGER NOT NULL,
    new_index INTEGER NOT NULL,
    consumption INTEGER NOT NULL,
    submitted_by UUID NOT NULL, -- employee id
    photo_urls TEXT[], -- array of image URLs
    is_abnormal BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(meter_id, reading_month)
);
CREATE INDEX idx_readings_meter_month ON meter_readings(meter_id, reading_month);
```

### 7.3. Pricing Service Database: `pricing_db`

**Bảng `price_tiers`:**
```sql
CREATE TABLE price_tiers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_type VARCHAR(20) NOT NULL,
    tier_from INTEGER NOT NULL,
    tier_to INTEGER NOT NULL, -- null means infinity
    price_per_unit INTEGER NOT NULL, -- VND
    effective_from DATE NOT NULL,
    effective_to DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

**Bảng `fees`:**
```sql
CREATE TABLE fees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    fee_type VARCHAR(50) NOT NULL, -- env, vat
    percentage NUMERIC(5,2) NOT NULL,
    effective_from DATE NOT NULL,
    effective_to DATE
);
```

### 7.4. Billing Service Database: `billing_db`

**Bảng `bills`:**
```sql
CREATE TABLE bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID NOT NULL,
    meter_id UUID NOT NULL,
    month DATE NOT NULL,
    old_index INTEGER NOT NULL,
    new_index INTEGER NOT NULL,
    consumption INTEGER NOT NULL,
    tier_breakdown JSONB NOT NULL, -- store tiers applied
    total_water BIGINT NOT NULL,
    environment_fee BIGINT NOT NULL,
    vat BIGINT NOT NULL,
    grand_total BIGINT NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'unpaid',
    paid_at TIMESTAMPTZ,
    payment_transaction_id VARCHAR(100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_bills_customer_status ON bills(customer_id, status);
CREATE INDEX idx_bills_month ON bills(month);
```

**Bảng `adjustments` (credit note):**
```sql
CREATE TABLE adjustments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    original_bill_id UUID NOT NULL REFERENCES bills(id),
    adjustment_amount BIGINT NOT NULL, -- positive or negative
    reason TEXT NOT NULL,
    approved_by UUID NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### 7.5. Payment Service Database: `payment_db`

**Bảng `payment_transactions`:**
```sql
CREATE TABLE payment_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    request_id UUID UNIQUE NOT NULL,
    bill_id UUID NOT NULL,
    amount BIGINT NOT NULL,
    payment_method VARCHAR(20) NOT NULL, -- momo, vnpay, cash
    status VARCHAR(20) NOT NULL, -- pending, success, failed, refunded
    gateway_transaction_id VARCHAR(100),
    gateway_response JSONB,
    retry_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_payment_bill ON payment_transactions(bill_id);
CREATE INDEX idx_payment_status ON payment_transactions(status);
```

### 7.6. Support Service Database: `support_db`

**Bảng `support_tickets`:**
```sql
CREATE TABLE support_tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID,
    customer_phone VARCHAR(15) NOT NULL,
    ticket_type VARCHAR(30) NOT NULL, -- leak, billing, pressure, other
    priority VARCHAR(10) NOT NULL, -- low, medium, high
    description TEXT NOT NULL,
    location GEOGRAPHY(POINT, 4326), -- PostGIS
    photo_urls TEXT[],
    status VARCHAR(20) NOT NULL DEFAULT 'open', -- open, assigned, in_progress, resolved, closed
    assigned_to UUID, -- technician id
    resolved_at TIMESTAMPTZ,
    satisfaction_score INTEGER CHECK (satisfaction_score BETWEEN 1 AND 5),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_tickets_status ON support_tickets(status);
CREATE INDEX idx_tickets_location ON support_tickets USING GIST(location);
```

### 7.7. Routing Optimizer Service: `routing_db`

**Bảng `optimization_logs`:**
```sql
CREATE TABLE optimization_logs (
    id BIGSERIAL PRIMARY KEY,
    algorithm VARCHAR(10) NOT NULL,
    num_waypoints INTEGER NOT NULL,
    total_distance_km NUMERIC(10,2),
    execution_time_ms INTEGER,
    optimized_order JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## 8. Message Contracts (RabbitMQ – tất cả event)

### 8.1. Exchange và Queue cấu hình

```yaml
exchanges:
  - name: billing.events
    type: topic
  - name: payment.events
    type: topic
  - name: support.events
    type: topic

queues:
  - name: billing.meter_readings
    bindings:
      - exchange: billing.events
        routing_key: meter.reading.submitted
  - name: payment.billing_updates
    bindings:
      - exchange: payment.events
        routing_key: payment.completed
```

### 8.2. Event payload mẫu

**Event `meter.reading.submitted`:**
```json
{
  "event_id": "550e8400-e29b-41d4-a716-446655440000",
  "event_type": "meter.reading.submitted",
  "timestamp": "2026-04-17T10:00:00Z",
  "version": "1.0",
  "data": {
    "customer_id": "abc123",
    "meter_id": "def456",
    "reading_month": "2026-03-01",
    "old_index": 1250,
    "new_index": 1310,
    "submitted_by": "employee_001"
  }
}
```

**Event `payment.completed`:**
```json
{
  "event_id": "550e8400-e29b-41d4-a716-446655440001",
  "event_type": "payment.completed",
  "timestamp": "2026-04-17T10:05:00Z",
  "data": {
    "transaction_id": "txn_001",
    "bill_id": "bill_001",
    "amount": 417450,
    "payment_method": "momo",
    "status": "success"
  }
}
```

### 8.3. Idempotency và Dead Letter

- Mỗi consumer kiểm tra `event_id` trong Redis (TTL 24h) để tránh xử lý trùng.
- Retry: 3 lần với backoff exponential (1s, 4s, 16s). Sau đó đưa vào DLX (dead letter exchange) với routing key `dlq.{service}`.

---

## 9. Triển khai & DevOps (Docker + Kubernetes)

### 9.1. Docker Compose cho môi trường dev

```yaml
version: '3.8'
services:
  postgres-customer:
    image: postgres:15-alpine
    environment:
      POSTGRES_DB: customer_db
      POSTGRES_USER: biwase
      POSTGRES_PASSWORD: dev123
    ports:
      - "5432:5432"
  rabbitmq:
    image: rabbitmq:3.12-management
    ports:
      - "5672:5672"
      - "15672:15672"
  customer-service:
    build: ./customer-service
    environment:
      DATABASE_URL: postgresql://biwase:dev123@postgres-customer/customer_db
      RABBITMQ_URL: amqp://guest:guest@rabbitmq:5672
    ports:
      - "8001:8000"
    depends_on:
      - postgres-customer
      - rabbitmq
```

### 9.2. Kubernetes Production (GKE)

**Deployment mẫu cho billing-service:**
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: billing-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: billing-service
  template:
    metadata:
      labels:
        app: billing-service
    spec:
      containers:
      - name: billing
        image: gcr.io/biwase/billing-service:latest
        ports:
        - containerPort: 8000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: url
        - name: RABBITMQ_URL
          valueFrom:
            secretKeyRef:
              name: rabbitmq-secret
              key: url
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "1Gi"
            cpu: "1000m"
        livenessProbe:
          httpGet:
            path: /health
            port: 8000
          initialDelaySeconds: 30
          periodSeconds: 10
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: billing-service-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: billing-service
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

### 9.3. CI/CD Pipeline (GitLab CI)

```yaml
stages:
  - test
  - build
  - deploy

variables:
  DOCKER_REGISTRY: gcr.io/biwase

unit-test:
  stage: test
  script:
    - cd customer-service && pytest --cov=app --cov-fail-under=80

build-image:
  stage: build
  script:
    - docker build -t $DOCKER_REGISTRY/billing-service:$CI_COMMIT_SHA .
    - docker push $DOCKER_REGISTRY/billing-service:$CI_COMMIT_SHA

deploy-staging:
  stage: deploy
  script:
    - kubectl set image deployment/billing-service billing-service=$DOCKER_REGISTRY/billing-service:$CI_COMMIT_SHA -n staging
    - kubectl rollout status deployment/billing-service -n staging
  only:
    - develop
```

---

## 10. Bảo mật & Tuân thủ (Chi tiết)

### 10.1. RBAC Matrix

| Role | customers (read) | customers (write) | bills (pay) | tickets (create) | tickets (assign) | optimize |
|------|-----------------|-------------------|-------------|------------------|------------------|----------|
| customer | own only | no | own only | yes | no | no |
| staff | all | limited (no delete) | no | all | assign | no |
| technician | read address only | no | no | read assigned | update status | read route |
| admin | all | all | all | all | all | yes |

### 10.2. Mã hóa dữ liệu nhạy cảm

```python
from cryptography.fernet import Fernet
from google.cloud import kms

# Encrypt CMND before storing
def encrypt_identity(plain_text: str) -> str:
    key = get_key_from_kms("projects/biwase/locations/global/keyRings/biwase/cryptoKeys/customer-key")
    f = Fernet(key)
    return f.encrypt(plain_text.encode()).decode()
```

### 10.3. Audit Logging

Middleware FastAPI ghi lại mọi request thay đổi dữ liệu (POST, PUT, DELETE) vào bảng `audit_logs`:

```python
async def audit_middleware(request: Request, call_next):
    if request.method in ["POST", "PUT", "DELETE"]:
        body = await request.body()
        # Ghi vào database hoặc gửi đến Elasticsearch
        await send_to_audit_log(request, body)
    return await call_next(request)
```

---

## 11. Kế hoạch kiểm thử (kèm tiêu chí pass/fail)

| Loại | Công cụ | Tiêu chí | Cách đo |
|------|---------|----------|---------|
| Unit test | pytest | Coverage ≥ 85% cho business logic | `pytest --cov` |
| Integration test | pytest + testcontainers | 100% event flow thành công (meter -> billing -> payment) | Chạy test suite với PostgreSQL và RabbitMQ thật |
| Contract test | Pact | 100% pact files verified giữa payment và billing | `pact verify` |
| E2E | Cypress | User hoàn thành flow thanh toán MoMo sandbox trong < 2 phút | Cypress dashboard |
| Load test | k6 | 1000 concurrent users, error rate < 1%, p95 < 500ms | k6 thresholds |
| Security | OWASP ZAP | Không có lỗ hổng mức high/critical | ZAP full scan |

**Ví dụ k6 load test script:**
```javascript
import http from 'k6/http';
import { check } from 'k6';

export let options = {
  stages: [
    { duration: '2m', target: 500 },
    { duration: '5m', target: 1000 },
    { duration: '2m', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  let res = http.get('http://api.biwase.vn/api/bills?customer_code=KH001');
  check(res, { 'status 200': (r) => r.status === 200 });
}
```

---

## 12. Vận hành & Disaster Recovery

### 12.1. Prometheus Alert Rules

```yaml
groups:
  - name: api_alerts
    rules:
      - alert: HighErrorRate
        expr: sum(rate(http_requests_total{status=~"5.."}[2m])) / sum(rate(http_requests_total[2m])) > 0.05
        for: 2m
        annotations:
          summary: "API error rate > 5%"
      - alert: RabbitMQQueueHigh
        expr: rabbitmq_queue_messages_ready > 1000
        for: 5m
        annotations:
          summary: "Queue backlog > 1000 messages"
```

### 12.2. Disaster Recovery Runbook

**RTO mục tiêu: 2 giờ, RPO: 15 phút**

1. **Phát hiện sự cố:** Grafana alert hoặc ticket từ BIWASE.
2. **Đánh giá:** Xác định service bị lỗi, database có bị corrupt không.
3. **Khôi phục database:**
   ```bash
   gcloud sql backups restore --backup-id=20260417-060000 --instance=biwase-postgres
   ```
4. **Khởi động lại service:** `kubectl rollout restart deployment -n biwase`
5. **Kiểm tra consistency:** Chạy script so sánh số lượng hóa đơn giữa DB backup và event log trong RabbitMQ.
6. **Thông báo hoàn tất DR:** Gửi email cho BIWASE IT.

---

## 13. Phụ lục kỹ thuật (GA/PSO tham số, sizing)

### 13.1. Tham số GA mặc định cho routing

```python
GA_PARAMS = {
    "pop_size": 200,
    "generations": 500,
    "cx_prob": 0.8,   # lai ghép
    "mut_prob": 0.02, # đột biến
    "elitism": 10,    # giữ lại 10 cá thể tốt nhất
    "tournament_size": 3
}
```

### 13.2. Resource sizing cho production (dự kiến)

| Service | Pods (min/max) | CPU (req/lim) | Memory (req/lim) | Storage |
|---------|---------------|---------------|------------------|---------|
| customer | 2/5 | 0.25/0.5 | 256Mi/512Mi | 10GB |
| billing | 3/10 | 0.5/1 | 512Mi/1Gi | 50GB (DB) |
| payment | 2/8 | 0.3/0.6 | 256Mi/512Mi | 20GB |
| routing | 1/3 | 1/2 | 1Gi/2Gi | 5GB |
| rabbitmq | 3 (stateful) | 0.5/1 | 1Gi/2Gi | 50GB (persistent) |

### 13.3. Chi phí dự kiến trên GCP (mỗi tháng)

- **GKE cluster:** 3 nodes (n2-standard-4) ~ $300
- **Cloud SQL (PostgreSQL HA):** 2 vCPU, 8GB RAM ~ $200
- **RabbitMQ (CloudAMQP hoặc tự quản):** $100
- **Load balancer + Ingress:** $20
- **Storage (200GB tổng):** $10
- **Tổng cộng:** ~$630/tháng (chưa bao gồm hỗ trợ 24/7)

---

**Kết thúc OpenSpec chi tiết mở rộng.**

Tài liệu này đủ chi tiết để các nhóm phát triển (backend, frontend, DevOps, QA) có thể bắt tay vào xây dựng ngay. Mọi cập nhật cần được phê duyệt bởi Ban dự án BIWASE và ghi nhận change log.