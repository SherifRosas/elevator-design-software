# Visual Guide to Elevator Design Software

This guide provides visual representations and flowcharts of the software's workflow and features.

## Main Workflow

```
┌─────────────────────────────────────────────────────────┐
│                    START DESIGN                          │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
         ┌───────────────────────┐
         │  Building Parameters  │
         │  - Building Type      │
         │  - Number of Floors   │
         │  - Population         │
         │  - Interfloor Distance│
         └───────────┬───────────┘
                     │
                     ▼
         ┌───────────────────────┐
         │   Traffic Analysis    │
         │  - Enter Elevator     │
         │    Parameters         │
         │  - Run Analysis       │
         │  - View Results       │
         └───────────┬───────────┘
                     │
                     ▼
         ┌───────────────────────┐
         │   Product Selection   │
         │  - Search Products    │
         │  - Compare Options    │
         │  - Select Product     │
         └───────────┬───────────┘
                     │
                     ▼
         ┌───────────────────────┐
         │  Compliance Check     │
         │  - ADA Validation     │
         │  - ASME A17.1 Check   │
         │  - Fix Violations     │
         └───────────┬───────────┘
                     │
                     ▼
         ┌───────────────────────┐
         │   Aesthetics (Optional)│
         │  - Select Materials   │
         │  - Configure Lighting │
         │  - 3D Preview         │
         └───────────┬───────────┘
                     │
                     ▼
         ┌───────────────────────┐
         │   Generate Output     │
         │  - PDF Report         │
         │  - Technical Drawings │
         │  - BIM Export         │
         └───────────┬───────────┘
                     │
                     ▼
         ┌───────────────────────┐
         │      Save Design      │
         └───────────────────────┘
```

## Traffic Analysis Flow

```
User Input
    │
    ├── Building Parameters
    │   ├── Building Type
    │   ├── Number of Floors
    │   ├── Population
    │   └── Interfloor Distance
    │
    └── Elevator Parameters
        ├── Speed
        ├── Capacity
        ├── Door Type
        └── Number of Elevators
    │
    ▼
┌─────────────────────┐
│  RTT Calculation    │
│  - Calculate RTT    │
│  - Handling Capacity│
│  - Interval         │
│  - Waiting Time     │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Quality Assessment │
│  - Excellent        │
│  - Good             │
│  - Acceptable       │
│  - Poor             │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Display Results   │
│  - Metrics         │
│  - Recommendations │
│  - Charts/Graphs   │
└─────────────────────┘
```

## Product Selection Flow

```
User Criteria
    │
    ├── Building Type
    ├── Number of Floors
    ├── Required Capacity
    └── Required Speed
    │
    ▼
┌─────────────────────┐
│  Search Database    │
│  - Match Criteria   │
│  - Filter Products  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Rank Results       │
│  - Best Match       │
│  - Alternatives     │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Display Products  │
│  - List View       │
│  - Details         │
│  - Comparison      │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Select Product     │
└─────────────────────┘
```

## Compliance Check Flow

```
Design Parameters
    │
    ├── Car Dimensions
    ├── Door Dimensions
    └── Control Features
    │
    ▼
┌─────────────────────┐
│  ADA Check          │
│  - Door Width       │
│  - Car Size         │
│  - Controls         │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  ASME A17.1 Check   │
│  - Safety Features  │
│  - Dimensions      │
│  - Equipment        │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  Generate Report    │
│  - Violations       │
│  - Recommendations │
│  - Status           │
└─────────────────────┘
```

## User Interface Layout

```
┌─────────────────────────────────────────────────────────┐
│  Header: Logo | Navigation | Settings | About          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │  Sidebar Navigation                             │  │
│  │  - Home                                         │  │
│  │  - Planning                                     │  │
│  │  - Products                                     │  │
│  │  - My Designs                                   │  │
│  │  - Settings                                     │  │
│  └─────────────────────────────────────────────────┘  │
│                                                         │
│  ┌─────────────────────────────────────────────────┐  │
│  │  Main Content Area                               │  │
│  │                                                  │  │
│  │  [Component Content]                            │  │
│  │                                                  │  │
│  └─────────────────────────────────────────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
┌──────────┐
│  User    │
└────┬─────┘
     │
     ▼
┌──────────┐      HTTP/REST      ┌──────────┐
│ Frontend │ ◄─────────────────► │ Backend  │
│  React   │                      │ Express  │
└────┬─────┘                      └────┬─────┘
     │                                  │
     │                                  ▼
     │                            ┌──────────┐
     │                            │Services  │
     │                            │  Layer   │
     │                            └────┬─────┘
     │                                  │
     │                                  ▼
     │                            ┌──────────┐
     │                            │Database  │
     │                            │PostgreSQL│
     │                            └──────────┘
     │
     ▼
┌──────────┐
│  Output  │
│  - PDF   │
│  - BIM   │
│  - Drawings│
└──────────┘
```

## Component Hierarchy

```
App
├── Layout
│   ├── Header
│   ├── Navigation
│   └── Footer
├── Pages
│   ├── Home
│   ├── Planning
│   │   ├── BuildingParameters
│   │   ├── TrafficAnalysis
│   │   └── PerformanceMetrics
│   ├── Products
│   │   ├── ProductSelector
│   │   └── ProductComparison
│   ├── DesignWorkflow
│   ├── MyDesigns
│   └── Settings
└── Components
    ├── Elevator3DViewer
    ├── ComplianceChecker
    ├── ExportMenu
    └── DesignSummary
```

## State Management Flow

```
┌─────────────────────┐
│  Design Context     │
│  - Building Params  │
│  - Elevator Params  │
│  - Analysis Results │
│  - Selected Product │
└──────────┬──────────┘
           │
           ├──► Components
           │
           ├──► API Calls
           │
           └──► Local Storage
```

## Error Handling Flow

```
Request
  │
  ▼
┌─────────────┐
│  Validation │
└──────┬──────┘
       │
       ├──► Valid: Continue
       │
       └──► Invalid: Return Error
              │
              ▼
         ┌─────────────┐
         │ Error Handler│
         │ - Log Error  │
         │ - Format     │
         │ - Return     │
         └─────────────┘
```

## Export Options

```
Design Complete
    │
    ├──► PDF Report
    │   └──► Comprehensive Design Document
    │
    ├──► Technical Drawings
    │   ├──► Hoistway Plan
    │   └──► Section View
    │
    ├──► BIM Export
    │   └──► IFC File
    │
    └──► JSON Export
        └──► Design Data
```

## Quality of Service Levels

```
┌─────────────────────────────────────┐
│  Excellent                          │
│  Interval: < 20s                   │
│  Waiting: < 15s                    │
└─────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Good                               │
│  Interval: 20-30s                   │
│  Waiting: 15-25s                    │
└─────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Acceptable                         │
│  Interval: 30-40s                   │
│  Waiting: 25-35s                    │
└─────────────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Poor                               │
│  Interval: > 40s                    │
│  Waiting: > 35s                     │
└─────────────────────────────────────┘
```

---

For more detailed information, see:
- [ARCHITECTURE_DIAGRAM.md](ARCHITECTURE_DIAGRAM.md) - System architecture
- [USER_GUIDE.md](USER_GUIDE.md) - Complete user manual
- [EXAMPLES.md](EXAMPLES.md) - Code examples

