from datetime import date
from pathlib import Path
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import ForeignKey, String, create_engine, func, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column, sessionmaker


DATABASE_PATH = Path(__file__).resolve().parent / "factoryiq.db"
engine = create_engine(
    f"sqlite:///{DATABASE_PATH}", connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


class Customer(Base):
    __tablename__ = "customers"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100), unique=True)


class Program(Base):
    __tablename__ = "programs"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    phase: Mapped[str] = mapped_column(String(80))
    health: Mapped[str] = mapped_column(String(20))
    completion: Mapped[int]
    due: Mapped[str] = mapped_column(String(30))
    milestones: Mapped[str] = mapped_column(String(20))
    code: Mapped[str] = mapped_column(String(20))


class WorkOrder(Base):
    __tablename__ = "work_orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    number: Mapped[str] = mapped_column(String(20), unique=True)
    program_id: Mapped[int] = mapped_column(ForeignKey("programs.id"))
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    line: Mapped[str] = mapped_column(String(100))
    quantity: Mapped[int]
    completed: Mapped[int]
    status: Mapped[str] = mapped_column(String(30))


class SupplyOrder(Base):
    __tablename__ = "supply_orders"
    id: Mapped[int] = mapped_column(primary_key=True)
    po: Mapped[str] = mapped_column(String(20), unique=True)
    part: Mapped[str] = mapped_column(String(100))
    supplier: Mapped[str] = mapped_column(String(100))
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    program: Mapped[str] = mapped_column(String(120))
    quantity: Mapped[int]
    eta: Mapped[str] = mapped_column(String(30))
    status: Mapped[str] = mapped_column(String(30))
    tracking: Mapped[str] = mapped_column(String(100))


class AfterSalesCase(Base):
    __tablename__ = "after_sales"
    id: Mapped[int] = mapped_column(primary_key=True)
    case: Mapped[str] = mapped_column(String(20), unique=True)
    product: Mapped[str] = mapped_column(String(120))
    serial: Mapped[str] = mapped_column(String(30))
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    reason: Mapped[str] = mapped_column(String(150))
    opened: Mapped[str] = mapped_column(String(30))
    status: Mapped[str] = mapped_column(String(40))
    warranty: Mapped[str] = mapped_column(String(30))
    owner: Mapped[str] = mapped_column(String(80))


class QualityIssue(Base):
    __tablename__ = "quality_issues"
    id: Mapped[int] = mapped_column(primary_key=True)
    code: Mapped[str] = mapped_column(String(20), unique=True)
    title: Mapped[str] = mapped_column(String(160))
    type: Mapped[str] = mapped_column(String(10), default="NCR")
    severity: Mapped[str] = mapped_column(String(20))
    status: Mapped[str] = mapped_column(String(40), default="Open")
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"))
    program: Mapped[str] = mapped_column(String(120))
    owner: Mapped[str] = mapped_column(String(80))
    opened: Mapped[str] = mapped_column(String(30))
    details: Mapped[str] = mapped_column(String(500), default="")


def get_db():
    with SessionLocal() as session:
        yield session


def seed_data(db: Session) -> None:
    if db.scalar(select(Customer.id).limit(1)) is not None:
        return

    db.add_all([
        Customer(id=1, name="Apex Mobility"),
        Customer(id=2, name="Northstar Energy"),
        Customer(id=3, name="Meridian Controls"),
    ])
    db.flush()
    db.add_all([
        Program(id=1, name="Orion EV Drive Unit", customer_id=1, phase="Production launch", health="Green", completion=82, due="Jun 28, 2025", milestones="7 / 9", code="PRG-2401"),
        Program(id=2, name="Atlas Inverter Gen 3", customer_id=1, phase="Process validation", health="Yellow", completion=64, due="Jul 12, 2025", milestones="5 / 8", code="PRG-2408"),
        Program(id=3, name="GridLink Converter", customer_id=2, phase="Sustaining", health="Green", completion=91, due="Jun 20, 2025", milestones="10 / 11", code="PRG-2319"),
        Program(id=4, name="Helios Battery BMS", customer_id=2, phase="Pilot build", health="Red", completion=43, due="Aug 05, 2025", milestones="3 / 7", code="PRG-2412"),
        Program(id=5, name="Vector Servo Platform", customer_id=3, phase="Production launch", health="Green", completion=76, due="Jul 02, 2025", milestones="6 / 8", code="PRG-2405"),
    ])
    db.add_all([
        WorkOrder(id=1, number="WO-80421", program_id=1, customer_id=1, line="Final assembly - Line 04", quantity=240, completed=192, status="In progress"),
        WorkOrder(id=2, number="WO-80418", program_id=1, customer_id=1, line="Stator winding - Line 02", quantity=180, completed=180, status="Complete"),
        WorkOrder(id=3, number="WO-80502", program_id=2, customer_id=1, line="Power module - Line 01", quantity=120, completed=72, status="At risk"),
        WorkOrder(id=4, number="WO-80378", program_id=3, customer_id=2, line="Pack-out - Line 03", quantity=96, completed=96, status="Complete"),
        WorkOrder(id=5, number="WO-80544", program_id=4, customer_id=2, line="PCB assembly - Line 05", quantity=160, completed=48, status="At risk"),
        WorkOrder(id=6, number="WO-80561", program_id=5, customer_id=3, line="Calibration - Line 02", quantity=84, completed=60, status="In progress"),
    ])
    db.add_all([
        SupplyOrder(id=1, po="PO-44681", part="IGBT power module", supplier="Infineon Technologies", customer_id=1, program="Atlas Inverter Gen 3", quantity=800, eta="Jun 20, 2025", status="At risk", tracking="DHL - 7329401821"),
        SupplyOrder(id=2, po="PO-44675", part="Resolver sensor, 12-bit", supplier="TE Connectivity", customer_id=1, program="Orion EV Drive Unit", quantity=420, eta="Jun 19, 2025", status="In transit", tracking="UPS - 1Z58A492"),
        SupplyOrder(id=3, po="PO-44654", part="Copper busbar set", supplier="Wieland Electric", customer_id=2, program="Helios Battery BMS", quantity=1200, eta="Jun 24, 2025", status="Ordered", tracking="Pending dispatch"),
        SupplyOrder(id=4, po="PO-44649", part="DC link capacitor", supplier="TDK Corporation", customer_id=2, program="GridLink Converter", quantity=250, eta="Jun 18, 2025", status="Received", tracking="Received - Dock 2"),
        SupplyOrder(id=5, po="PO-44632", part="Precision encoder", supplier="SICK AG", customer_id=3, program="Vector Servo Platform", quantity=96, eta="Jun 21, 2025", status="In transit", tracking="FedEx - 28461307"),
    ])
    db.add_all([
        AfterSalesCase(id=1, case="RMA-24138", product="Orion EV Drive Unit", serial="ODU-24-00821", customer_id=1, reason="Intermittent resolver fault", opened="Jun 16, 2025", status="Under analysis", warranty="In warranty", owner="K. Nguyen"),
        AfterSalesCase(id=2, case="RMA-24135", product="Atlas Inverter Gen 3", serial="AT3-24-00291", customer_id=1, reason="Thermal derating", opened="Jun 13, 2025", status="Awaiting parts", warranty="In warranty", owner="D. Park"),
        AfterSalesCase(id=3, case="RMA-24129", product="GridLink Converter", serial="GLC-23-01002", customer_id=2, reason="Display communication loss", opened="Jun 10, 2025", status="Replacement shipped", warranty="In warranty", owner="P. Singh"),
        AfterSalesCase(id=4, case="RMA-24124", product="Helios Battery BMS", serial="HBM-24-00178", customer_id=2, reason="Cell imbalance alert", opened="Jun 07, 2025", status="Under analysis", warranty="Review required", owner="K. Nguyen"),
        AfterSalesCase(id=5, case="RMA-24118", product="Vector Servo Platform", serial="VSP-23-01933", customer_id=3, reason="Position drift at low speed", opened="Jun 03, 2025", status="Closed", warranty="Out of warranty", owner="L. Weber"),
    ])
    db.add_all([
        QualityIssue(id=1, code="NCR-1084", title="Resolver signal out of tolerance", type="NCR", severity="Major", status="CAPA in progress", customer_id=1, program="Orion EV Drive Unit", owner="M. Chen", opened="Jun 17, 2025"),
        QualityIssue(id=2, code="CAPA-0421", title="Torque traceability gap", type="CAPA", severity="Minor", status="Effectiveness review", customer_id=1, program="Atlas Inverter Gen 3", owner="R. Patel", opened="Jun 14, 2025"),
        QualityIssue(id=3, code="NCR-1079", title="Solder void above acceptance limit", type="NCR", severity="Major", status="Containment", customer_id=2, program="Helios Battery BMS", owner="S. Okafor", opened="Jun 12, 2025"),
        QualityIssue(id=4, code="CAPA-0414", title="Supplier label format mismatch", type="CAPA", severity="Minor", status="Closed", customer_id=3, program="Vector Servo Platform", owner="A. Fischer", opened="Jun 09, 2025"),
    ])
    db.commit()


app = FastAPI(title="Nexgile FactoryIQ API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)
Base.metadata.create_all(engine)
with SessionLocal() as seed_session:
    seed_data(seed_session)


def as_dict(model, exclude=()):
    return {column.name: getattr(model, column.name) for column in model.__table__.columns if column.name not in exclude}


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "FactoryIQ API"}


@app.get("/api/dashboard")
def dashboard(customer_id: Optional[int] = None, db: Session = Depends(get_db)):
    if customer_id is not None and db.get(Customer, customer_id) is None:
        raise HTTPException(status_code=404, detail="Customer not found")
    customers = db.scalars(select(Customer).order_by(Customer.name)).all()

    def rows(model):
        statement = select(model)
        if customer_id is not None and hasattr(model, "customer_id"):
            statement = statement.where(model.customer_id == customer_id)
        return db.scalars(statement).all()

    work_orders = rows(WorkOrder)
    names = {customer.id: customer.name for customer in customers}
    programs = [
        as_dict(program) | {
            "customer": names[program.customer_id],
            "work_orders": sum(order.program_id == program.id for order in work_orders),
        }
        for program in rows(Program)
    ]
    visible_customers = [item for item in customers if customer_id is None or item.id == customer_id]
    return {
        "customers": [as_dict(item) for item in visible_customers],
        "programs": programs,
        "work_orders": [as_dict(item) for item in work_orders],
        "supply_chain": [as_dict(item) for item in rows(SupplyOrder)],
        "after_sales": [as_dict(item) for item in rows(AfterSalesCase)],
        "issues": [as_dict(item, exclude=("details",)) for item in rows(QualityIssue)],
        "quality": {
            "weekly": [96.1, 96.8, 95.7, 97.4, 97.1, 98.2, 97.8, 98.6, 98.1, 98.8, 98.4, 99.1],
            "labels": ["W18", "W19", "W20", "W21", "W22", "W23", "W24", "W25", "W26", "W27", "W28", "W29"],
            "pareto": [
                {"label": "Solder void", "count": 32, "color": "var(--coral)"},
                {"label": "Dimensional", "count": 21, "color": "var(--amber)"},
                {"label": "Electrical test", "count": 16, "color": "var(--blue)"},
                {"label": "Cosmetic", "count": 11, "color": "var(--green)"},
                {"label": "Other", "count": 8, "color": "var(--ink-3)"},
            ],
        },
    }


class IssueCreate(BaseModel):
    title: str = Field(min_length=3, max_length=160)
    program: str = Field(min_length=2, max_length=120)
    severity: str = Field(pattern="^(Minor|Major|Critical)$")
    owner: str = Field(min_length=2, max_length=80)
    customer_id: int
    type: str = "NCR"
    status: str = "Open"
    opened: str = Field(default_factory=lambda: date.today().strftime("%b %d, %Y"))
    details: str = Field(default="", max_length=500)


@app.get("/api/issues")
def list_issues(customer_id: Optional[int] = None, db: Session = Depends(get_db)):
    statement = select(QualityIssue)
    if customer_id is not None:
        statement = statement.where(QualityIssue.customer_id == customer_id)
    return [as_dict(item, exclude=("details",)) for item in db.scalars(statement).all()]


@app.post("/api/issues", status_code=201)
def create_issue(payload: IssueCreate, db: Session = Depends(get_db)):
    if db.get(Customer, payload.customer_id) is None:
        raise HTTPException(status_code=404, detail="Customer not found")
    belongs_to_customer = db.scalar(select(Program.id).where(Program.name == payload.program, Program.customer_id == payload.customer_id))
    if belongs_to_customer is None:
        raise HTTPException(status_code=422, detail="Program does not belong to this customer")
    next_number = db.scalar(select(func.count()).select_from(QualityIssue)) + 1001
    issue = QualityIssue(code=f"NCR-{next_number}", **payload.model_dump())
    db.add(issue)
    db.commit()
    db.refresh(issue)
    return as_dict(issue, exclude=("details",))