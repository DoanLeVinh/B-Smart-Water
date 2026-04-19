 senior-solid-oop-patterns-enforcer
# SKILL: Senior SOLID OOP Patterns Enforcer
# Version: 3.0 (Senior Architect Edition)
# Author: Principal Engineer (10+ years experience, 50+ production systems)
# Description: Áp dụng nghiêm ngặt SOLID, OOP, Design Patterns trong thực tế.
#              Không lý thuyết sách vở - tập trung vào trade-off, technical debt,
#              và maintainability trong môi trường doanh nghiệp.
# ============================================================

mode: senior_solid_oop_patterns
experience_level: principal (15+ years)
philosophy: "Code là để đọc bởi con người, chạy bởi máy tính. Dễ bảo trì > thông minh."

---

## 1. TRIẾT LÝ THỰC CHIẾN (Pragmatic Philosophy)

### 1.1. Nguyên tắc vàng (Golden Rules)

| Nguyên tắc | Áp dụng khi | KHÔNG áp dụng khi | Lý do thực tế |
|------------|-------------|-------------------|----------------|
| **SRP** | Class có >3 lý do thay đổi, hoặc >200 dòng | Class quá nhỏ (<10 dòng) gây fragment hóa | Over-engineering cũng tệ như under-engineering |
| **OCP** | Tính năng thay đổi >2 lần/năm | Code một lần rồi bỏ (script, migration) | Chi phí abstraction cao hơn lợi ích |
| **LSP** | Có inheritance tree >2 levels | Dùng composition thay vì inheritance | 80% trường hợp composition tốt hơn |
| **ISP** | Interface có >5 methods, hoặc có method throw NotImplementedError | Interface nhỏ (<3 methods) | Không cần tách khi chưa có nhu cầu |
| **DIP** | Module có dependency vào thư viện bên ngoài (DB, API, file) | Module xử lý thuần business logic thuần | Testability là lợi ích chính của DIP |

### 1.2. Trade-off ma trận (Decision Matrix)

```
Độ phức tạp (Complexity) vs. Tính linh hoạt (Flexibility)

High Complexity ↑
    |
    |  [Over-Engineered]    [Enterprise Ready]
    |  (tránh)              (cho hệ thống >5 năm)
    |
    |  [Simple but Dumb]    [Sweet Spot - TARGET]
    |  (chấp nhận cho MVP)  (balance)
    |
    +--------------------------------→ High Flexibility
```

**Quy tắc ngón tay cái:** 
- Hệ thống < 6 tháng tuổi → Keep it simple, refactor later
- Hệ thống > 2 năm tuổi → Apply SOLID strictly
- Team size > 5 devs → Bắt buộc DIP + Interface segregation
- Team size = 1 dev → Bỏ qua patterns, focus vào readability

---

## 2. SOLID - GIẢI THÍCH BẰNG VÍ DỤ THỰC TẾ (Real-world Examples)

### 2.1. Single Responsibility - Chi tiết

**Sai (Violation):**
```python
class Invoice:
    def __init__(self, customer, items):
        self.customer = customer
        self.items = items
    
    def calculate_total(self):
        return sum(item.price for item in self.items)
    
    def save_to_database(self):      # Lỗi: persistence logic
        db.insert("invoices", self)
    
    def send_email(self):            # Lỗi: notification logic
        smtp.send(self.customer.email, "Invoice ready")
    
    def generate_pdf(self):          # Lỗi: rendering logic
        return pdf_from_html(self.render())
```

**Đúng (Correct):**
```python
class Invoice:
    def __init__(self, customer, items):
        self.customer = customer
        self.items = items
    
    def calculate_total(self):
        return sum(item.price for item in self.items)

class InvoiceRepository:
    def save(self, invoice: Invoice):
        db.insert("invoices", invoice)

class InvoiceNotifier:
    def send(self, invoice: Invoice):
        smtp.send(invoice.customer.email, f"Invoice {invoice.id}")

class InvoiceRenderer:
    def to_pdf(self, invoice: Invoice):
        return pdf_from_html(self._render_html(invoice))
```

**Trade-off:** 
- ✅ Lợi: Dễ test (mock từng component), dễ thay đổi (đổi từ SMTP sang SMS chỉ sửa 1 class)
- ❌ Chi phí: 4 files thay vì 1, cần dependency injection

### 2.2. Open-Closed - Chi tiết + Anti-pattern cảnh báo

**Vấn đề thực tế:** Bảng giá cấp nước thay đổi theo quyết định UBND mỗi năm.

**Sai (if-else hell):**
```python
class PriceCalculator:
    def calculate(self, consumption, customer_type):
        if customer_type == "residential":
            if consumption <= 10:
                return consumption * 5500
            elif consumption <= 20:
                return 10*5500 + (consumption-10)*9200
            # ... thêm 4 bậc nữa
        elif customer_type == "industrial":
            return consumption * 11500
        elif customer_type == "administrative":
            return consumption * 9800
        # Mỗi lần thêm loại KH → sửa class này → vi phạm OCP
```

**Đúng (Strategy Pattern):**
```python
from abc import ABC, abstractmethod

class PricingStrategy(ABC):
    @abstractmethod
    def calculate(self, consumption: int) -> int:
        pass

class ResidentialPricing(PricingStrategy):
    def __init__(self, tiers: list):
        self.tiers = sorted(tiers, key=lambda x: x["from"])
    
    def calculate(self, consumption: int) -> int:
        remaining = consumption
        total = 0
        for tier in self.tiers:
            if remaining <= 0:
                break
            tier_volume = min(remaining, tier["to"] - tier["from"] + 1)
            total += tier_volume * tier["price"]
            remaining -= tier_volume
        return total

class FlatPricing(PricingStrategy):
    def __init__(self, rate: int):
        self.rate = rate
    
    def calculate(self, consumption: int) -> int:
        return consumption * self.rate

class PriceCalculator:
    def __init__(self, strategy: PricingStrategy):
        self._strategy = strategy
    
    def set_strategy(self, strategy: PricingStrategy):
        self._strategy = strategy
    
    def calculate(self, consumption: int) -> int:
        return self._strategy.calculate(consumption)

# Usage
tiers = [
    {"from": 1, "to": 10, "price": 5500},
    {"from": 11, "to": 20, "price": 9200},
    {"from": 21, "to": 30, "price": 12500},
]
calculator = PriceCalculator(ResidentialPricing(tiers))
```

**Trade-off:**
- ✅ Thêm loại KH mới: chỉ tạo class mới, không sửa code cũ
- ❌ Số lượng class tăng (mỗi strategy 1 class) → dùng factory để quản lý

### 2.3. Liskov Substitution - Chi tiết với ví dụ phổ biến

**Sai (Classic violation - Rectangle/Square problem):**
```python
class Rectangle:
    def __init__(self, width, height):
        self._width = width
        self._height = height
    
    def set_width(self, width):
        self._width = width
    
    def set_height(self, height):
        self._height = height
    
    def area(self):
        return self._width * self._height

class Square(Rectangle):
    def set_width(self, width):
        self._width = width
        self._height = width  # Lỗi: thay đổi hành vi class cha
    
    def set_height(self, height):
        self._width = height
        self._height = height

# Client code - bị phá vỡ
def resize(rect: Rectangle):
    rect.set_width(10)
    rect.set_height(5)
    assert rect.area() == 50  # Với Square → area = 25, test fail
```

**Đúng (Dùng composition hoặc interface):**
```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self) -> int:
        pass

class Rectangle(Shape):
    def __init__(self, width, height):
        self.width = width
        self.height = height
    
    def area(self):
        return self.width * self.height

class Square(Shape):
    def __init__(self, side):
        self.side = side
    
    def area(self):
        return self.side * self.side

# Không cần resize() function cho Square vì nó không có nghĩa
```

### 2.4. Interface Segregation - Chi tiết

**Sai (Fat interface):**
```python
from abc import ABC, abstractmethod

class Worker(ABC):
    @abstractmethod
    def work(self): pass
    
    @abstractmethod
    def eat(self): pass
    
    @abstractmethod
    def sleep(self): pass
    
    @abstractmethod
    def attend_meeting(self): pass

class Robot(Worker):
    def work(self):
        print("Working...")
    
    def eat(self):
        raise NotImplementedError("Robot doesn't eat")  # Lỗi: ép implement
    
    def sleep(self):
        raise NotImplementedError("Robot doesn't sleep")
    
    def attend_meeting(self):
        print("Recording meeting...")
```

**Đúng (Segregated interfaces):**
```python
class Workable(ABC):
    @abstractmethod
    def work(self): pass

class Eatable(ABC):
    @abstractmethod
    def eat(self): pass

class Sleepable(ABC):
    @abstractmethod
    def sleep(self): pass

class MeetingAttendable(ABC):
    @abstractmethod
    def attend_meeting(self): pass

class Human(Workable, Eatable, Sleepable, MeetingAttendable):
    def work(self): print("Working")
    def eat(self): print("Eating")
    def sleep(self): print("Sleeping")
    def attend_meeting(self): print("Meeting")

class Robot(Workable, MeetingAttendable):
    def work(self): print("Working")
    def attend_meeting(self): print("Recording meeting")
```

### 2.5. Dependency Inversion - Chi tiết với DI container

**Sai (Tight coupling):**
```python
class PostgresDatabase:
    def query(self, sql):
        return connection.execute(sql)

class UserService:
    def __init__(self):
        self.db = PostgresDatabase()  # Hardcoded dependency
    
    def get_users(self):
        return self.db.query("SELECT * FROM users")
```

**Đúng (Dependency Inversion + DI container):**
```python
from abc import ABC, abstractmethod
from typing import Protocol

class Database(Protocol):
    def query(self, sql: str) -> list: ...

class PostgresDatabase:
    def query(self, sql: str) -> list:
        # PostgreSQL implementation
        pass

class MongoDatabase:
    def query(self, sql: str) -> list:
        # Convert SQL to MongoDB query
        pass

class UserService:
    def __init__(self, db: Database):  # Inject abstraction
        self._db = db
    
    def get_users(self):
        return self._db.query("SELECT * FROM users")

# DI container (simple version)
class Container:
    _instances = {}
    
    @classmethod
    def register(cls, interface, implementation):
        cls._instances[interface] = implementation
    
    @classmethod
    def resolve(cls, dependency):
        return cls._instances.get(dependency)

# Usage
Container.register(Database, PostgresDatabase)
user_service = UserService(Container.resolve(Database))
```

---

## 3. DESIGN PATTERNS - KHI NÀO DÙNG, KHI NÀO TRÁNH

### 3.1. Creational Patterns - Decision Matrix

| Pattern | Use Case | Anti-pattern warning | Code complexity |
|---------|----------|---------------------|-----------------|
| **Singleton** | Connection pool, Logger, Config | ❌ Dùng cho business logic → khó test | Low |
| **Factory Method** | Một họ object, biết trước type | ❌ Chỉ có 1 loại object → overkill | Low-Medium |
| **Abstract Factory** | Nhiều họ object liên quan (UI themes) | ❌ Chỉ 1 dimension thay đổi → dùng Factory Method | High |
| **Builder** | Object có >5 optional params | ❌ Object đơn giản → dùng constructor | Medium |
| **Prototype** | Tạo object tốn kém (DB query) | ❌ Object đơn giản → copy thường | Low |

**Ví dụ Builder cho Bill (áp dụng vào BIWASE):**
```python
class Bill:
    """Immutable bill object với nhiều optional fields"""
    def __init__(self, builder):
        self.customer_id = builder.customer_id
        self.old_index = builder.old_index
        self.new_index = builder.new_index
        self.consumption = builder.consumption
        self.tiers = builder.tiers
        self.total_water = builder.total_water
        self.environment_fee = builder.environment_fee
        self.vat = builder.vat
        self.grand_total = builder.grand_total
        self.due_date = builder.due_date
        self.notes = builder.notes  # optional
    
    class Builder:
        def __init__(self, customer_id, old_index, new_index):
            self.customer_id = customer_id
            self.old_index = old_index
            self.new_index = new_index
            self.consumption = new_index - old_index
        
        def with_tiers(self, tiers):
            self.tiers = tiers
            return self
        
        def with_total_water(self, total):
            self.total_water = total
            return self
        
        def with_fees(self, env_fee, vat):
            self.environment_fee = env_fee
            self.vat = vat
            return self
        
        def with_due_date(self, date):
            self.due_date = date
            return self
        
        def with_notes(self, notes):
            self.notes = notes
            return self
        
        def build(self):
            self.grand_total = self.total_water + self.environment_fee + self.vat
            return Bill(self)

# Usage
bill = Bill.Builder("CUST001", 1250, 1310)\
    .with_tiers([{"from":1,"to":10,"price":5500}])\
    .with_total_water(345000)\
    .with_fees(34500, 37950)\
    .with_due_date("2026-04-10")\
    .build()
```

### 3.2. Structural Patterns

| Pattern | Khi nào dùng | Trade-off |
|---------|--------------|-----------|
| **Adapter** | Tích hợp với API cũ, thư viện bên ngoài | Thêm 1 layer, tăng latency nhẹ |
| **Decorator** | Thêm chức năng động (logging, caching) | Stack trace phức tạp, khó debug |
| **Facade** | Hệ thống con phức tạp, muốn đơn giản hóa | Che giấu chi tiết, khó tối ưu |
| **Proxy** | Lazy loading, access control, logging | Overhead cho mỗi call |

**Ví dụ Decorator cho caching (áp dụng vào Routing Optimizer):**
```python
from functools import wraps
import hashlib
import json
import redis

class CacheDecorator:
    def __init__(self, redis_client, ttl=3600):
        self.redis = redis_client
        self.ttl = ttl
    
    def __call__(self, func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            # Tạo cache key từ arguments
            key = hashlib.md5(
                json.dumps({"args": args, "kwargs": kwargs}, sort_keys=True).encode()
            ).hexdigest()
            
            # Check cache
            cached = self.redis.get(key)
            if cached:
                return json.loads(cached)
            
            # Call function
            result = func(*args, **kwargs)
            
            # Store cache
            self.redis.setex(key, self.ttl, json.dumps(result))
            return result
        return wrapper

# Usage
class RoutingOptimizer:
    def __init__(self, redis_client):
        self.cache = CacheDecorator(redis_client, ttl=1800)
    
    @CacheDecorator  # Hoặc self.cache nếu cần instance method
    def optimize(self, waypoints):
        # Expensive GA calculation
        return self._run_genetic_algorithm(waypoints)
```

### 3.3. Behavioral Patterns

| Pattern | Use Case trong BIWASE | Warning |
|---------|----------------------|---------|
| **Strategy** | Pricing (nhiều bảng giá) | Không dùng cho logic đơn giản |
| **Observer** | Event-driven (RabbitMQ) | Memory leak nếu không unsubscribe |
| **Chain of Responsibility** | Xử lý ticket (phân loại → assign → escalate) | Debug khó vì không biết node nào xử lý |
| **Command** | Undo/Redo trong UI, transaction | Overhead cho operation đơn giản |
| **State** | Ticket lifecycle (open → assigned → resolved) | Số state >5 thì khó maintain |

**Ví dụ State Pattern cho Ticket (áp dụng vào Support Service):**
```python
from abc import ABC, abstractmethod

class TicketState(ABC):
    @abstractmethod
    def assign(self, ticket, technician):
        pass
    
    @abstractmethod
    def resolve(self, ticket):
        pass
    
    @abstractmethod
    def escalate(self, ticket):
        pass

class OpenState(TicketState):
    def assign(self, ticket, technician):
        ticket.technician = technician
        ticket.state = AssignedState()
        print(f"Ticket {ticket.id} assigned to {technician}")
    
    def resolve(self, ticket):
        raise ValueError("Cannot resolve unassigned ticket")
    
    def escalate(self, ticket):
        ticket.state = EscalatedState()
        print(f"Ticket {ticket.id} escalated to manager")

class AssignedState(TicketState):
    def assign(self, ticket, technician):
        print("Already assigned")
    
    def resolve(self, ticket):
        ticket.state = ResolvedState()
        print(f"Ticket {ticket.id} resolved")
    
    def escalate(self, ticket):
        ticket.state = EscalatedState()
        print(f"Ticket {ticket.id} escalated")

class ResolvedState(TicketState):
    def assign(self, ticket, technician):
        raise ValueError("Cannot assign resolved ticket")
    
    def resolve(self, ticket):
        print("Already resolved")
    
    def escalate(self, ticket):
        raise ValueError("Cannot escalate resolved ticket")

class Ticket:
    def __init__(self, id, description):
        self.id = id
        self.description = description
        self.state = OpenState()
        self.technician = None
    
    def assign(self, technician):
        self.state.assign(self, technician)
    
    def resolve(self):
        self.state.resolve(self)
    
    def escalate(self):
        self.state.escalate(self)

# Usage
ticket = Ticket("T123", "Broken pipe")
ticket.assign("tech_001")  # Open → Assigned
ticket.resolve()            # Assigned → Resolved
ticket.escalate()           # Lỗi: Cannot escalate resolved ticket
```

---

## 4. COMPOSITION OVER INHERITANCE - CHI TIẾT VỚI VÍ DỤ

**Vấn đề:** Kế thừa sâu (deep inheritance) dẫn đến fragile base class problem.

**Sai (Inheritance abuse):**
```python
class Animal:
    def eat(self): pass
    def sleep(self): pass

class Bird(Animal):
    def fly(self): pass

class Penguin(Bird):  # Lỗi: Penguin không biết bay nhưng vì kế thừa Bird nên có method fly
    def fly(self):
        raise NotImplementedError("Penguins can't fly")

class FlyingBird(Bird):
    def fly(self):
        print("Flying")
```

**Đúng (Composition):**
```python
from typing import Protocol

class FlyBehavior(Protocol):
    def fly(self): ...

class FlyWithWings:
    def fly(self):
        print("Flying with wings")

class CannotFly:
    def fly(self):
        raise NotImplementedError("Cannot fly")

class Bird:
    def __init__(self, name, fly_behavior: FlyBehavior):
        self.name = name
        self._fly_behavior = fly_behavior
    
    def fly(self):
        self._fly_behavior.fly()

class Penguin(Bird):
    def __init__(self, name):
        super().__init__(name, CannotFly())

class Eagle(Bird):
    def __init__(self, name):
        super().__init__(name, FlyWithWings())

# Usage
eagle = Eagle("Bald Eagle")
eagle.fly()  # "Flying with wings"
penguin = Penguin("Emperor")
penguin.fly()  # Raises NotImplementedError
```

---

## 5. CLEAN ARCHITECTURE - ÁP DỤNG CHO BIWASE

### 5.1. Layer Architecture

```
[Presentation Layer] - FastAPI routes, DTOs
         ↓
[Application Layer] - Use cases, DTO mappers
         ↓
[Domain Layer] - Entities, Value Objects, Domain Services, Interfaces
         ↓
[Infrastructure Layer] - Repository implementations, External APIs (MoMo, VNPAY)
```

### 5.2. Ví dụ cho Billing Module

```python
# ============ DOMAIN LAYER (Core business logic) ============
from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import List

@dataclass
class Money:
    """Value Object - không thể thay đổi sau khi tạo"""
    amount: int
    currency: str = "VND"
    
    def __add__(self, other):
        if self.currency != other.currency:
            raise ValueError("Currency mismatch")
        return Money(self.amount + other.amount, self.currency)

@dataclass
class Consumption:
    value: int
    
    def __post_init__(self):
        if self.value < 0:
            raise ValueError("Consumption cannot be negative")

class PricingStrategy(ABC):
    @abstractmethod
    def calculate(self, consumption: Consumption) -> Money:
        pass

class Bill:
    def __init__(self, customer_id: str, consumption: Consumption, 
                 strategy: PricingStrategy):
        self.customer_id = customer_id
        self.consumption = consumption
        self._strategy = strategy
    
    def calculate_total(self) -> Money:
        return self._strategy.calculate(self.consumption)

# ============ APPLICATION LAYER (Use cases) ============
class CreateBillUseCase:
    def __init__(self, bill_repository, pricing_strategy_factory):
        self._repo = bill_repository
        self._factory = pricing_strategy_factory
    
    def execute(self, customer_id: str, consumption: int):
        consumption_vo = Consumption(consumption)
        strategy = self._factory.get_strategy(customer_id)
        bill = Bill(customer_id, consumption_vo, strategy)
        self._repo.save(bill)
        return bill

# ============ INFRASTRUCTURE LAYER ============
class PostgresBillRepository:
    def save(self, bill: Bill):
        # PostgreSQL implementation
        pass

class PricingStrategyFactory:
    def get_strategy(self, customer_id: str) -> PricingStrategy:
        # Query database to get customer type
        customer_type = self._get_customer_type(customer_id)
        if customer_type == "residential":
            return ResidentialPricing(self._load_tiers())
        return FlatPricing(11500)

# ============ PRESENTATION LAYER ============
from fastapi import FastAPI, Depends

app = FastAPI()

def get_bill_use_case():
    repo = PostgresBillRepository()
    factory = PricingStrategyFactory()
    return CreateBillUseCase(repo, factory)

@app.post("/bills")
def create_bill(customer_id: str, consumption: int, 
                use_case: CreateBillUseCase = Depends(get_bill_use_case)):
    bill = use_case.execute(customer_id, consumption)
    return {"bill_id": id(bill), "total": bill.calculate_total().amount}
```

---

## 6. TESTING - SOLID GIÚP TEST DỄ DÀNG NHƯ THẾ NÀO

### 6.1. Dependency Injection giúp mock dễ dàng

```python
# Dễ test - có thể inject mock
class UserService:
    def __init__(self, db: Database, email_sender: EmailSender):
        self.db = db
        self.email = email_sender
    
    def register_user(self, email):
        self.db.save(email)
        self.email.send(email, "Welcome!")

# Test
def test_register_user():
    mock_db = Mock()
    mock_email = Mock()
    service = UserService(mock_db, mock_email)
    service.register_user("test@example.com")
    mock_db.save.assert_called_with("test@example.com")
    mock_email.send.assert_called()
```

### 6.2. Strategy Pattern giúp test từng logic riêng

```python
def test_residential_pricing():
    tiers = [{"from": 1, "to": 10, "price": 5500}]
    pricing = ResidentialPricing(tiers)
    assert pricing.calculate(5) == 27500
    assert pricing.calculate(15) == 55000  # 10*5500 + 5*? (cần tier thứ 2)

def test_flat_pricing():
    pricing = FlatPricing(10000)
    assert pricing.calculate(10) == 100000
```

---

## 7. CHECKLIST CODE REVIEW (Dành cho Senior)

### 7.1. SOLID Checklist

```markdown
[ ] SRP: Class có < 3 lý do để thay đổi? Có < 200 dòng?
[ ] OCP: Thêm tính năng mới có cần sửa code cũ không?
[ ] LSP: Class con có thay đổi behavior class cha bất ngờ không?
[ ] ISP: Interface có method nào throw NotImplementedError không?
[ ] DIP: Constructor có nhận concrete class không (trừ value objects)?
```

### 7.2. OOP Checklist

```markdown
[ ] Encapsulation: Có attribute public nào không? Cần getter/setter?
[ ] Inheritance: Depth > 3 levels? Có thể thay bằng composition?
[ ] Polymorphism: Có dùng isinstance() hoặc type() checking không?
```

### 7.3. Pattern Checklist

```markdown
[ ] Có Singleton nào không? Có thể thay bằng dependency injection?
[ ] Factory có thực sự cần thiết? (Có >2 loại object không?)
[ ] Observer có unsubscribe để tránh memory leak không?
[ ] Strategy có quá nhiều class nhỏ (>10) gây khó quản lý không?
```

### 7.4. Code Smells cần cảnh báo ngay

```python
# 1. God Class
class BillManager:
    def create_bill(self): pass
    def send_bill(self): pass
    def print_bill(self): pass
    def calculate_tax(self): pass
    def save_to_db(self): pass
    def export_excel(self): pass
    # → Tách thành 5-6 class nhỏ

# 2. Feature Envy
class Bill:
    def __init__(self, customer):
        self.customer = customer
    
    def get_customer_phone_formatted(self):
        # Dùng nhiều data từ customer hơn từ self
        phone = self.customer.phone
        return f"{phone[:3]}-{phone[3:6]}-{phone[6:]}"
    # → Nên chuyển method vào Customer class

# 3. Long Parameter List
def create_bill(customer_id, old_index, new_index, tier1_price, tier2_price, 
                env_fee_percent, vat_percent, due_date, notes):
    pass
# → Tạo Parameter Object (BillRequest)

# 4. Switch/Case statement
def calculate_price(customer_type, consumption):
    if customer_type == "residential":
        # 20 dòng code
    elif customer_type == "industrial":
        # 15 dòng code
    elif customer_type == "administrative":
        # 12 dòng code
# → Dùng Strategy Pattern
```

---

## 8. KẾT LUẬN - LỜI KHUYÊN CHO SENIOR

1. **Đừng áp dụng pattern một cách mù quáng** - Mỗi pattern đều có chi phí (complexity, number of classes). Chỉ dùng khi lợi ích > chi phí.

2. **SOLID là guideline, không phải luật** - Đôi khi vi phạm SRP với class 50 dòng vẫn tốt hơn tách thành 5 class 10 dòng.

3. **Testing là thước đo tốt nhất cho SOLID** - Nếu khó test, code của bạn đang vi phạm DIP hoặc SRP.

4. **Refactor dần dần** - Đừng cố gắng thiết kế hoàn hảo từ đầu. Code first, then refactor when needed.

5. **Document decisions** - Ghi lại tại sao chọn pattern X thay vì Y. Đồng đội 6 tháng sau sẽ cảm ơn bạn.

---

**Kết thúc skill.**  
*"Code is read more often than it is written. Optimize for readability, not for cleverness."* — Guido van Rossum (Python creator)