(() => {
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const budgetDisplay = document.getElementById("budgetDisplay");
  const progressDisplay = document.getElementById("progressDisplay");
  const progressBar = document.getElementById("progressBar");
  const scoreDisplay = document.getElementById("scoreDisplay");
  const phaseSubtitle = document.getElementById("phaseSubtitle");
  const diffPill = document.getElementById("diffPill");
  const startBtn = document.getElementById("startBtn");
  const restartBtn = document.getElementById("restartBtn");
  const nextPhaseBtn = document.getElementById("nextPhaseBtn");

  const statusBanner = document.getElementById("statusBanner");
  const bannerContent = statusBanner.querySelector(".banner-content");
  const bannerTitle = document.getElementById("bannerTitle");
  const bannerMessage = document.getElementById("bannerMessage");
  const bannerActions = document.getElementById("bannerActions");

  // Grid & Phase configurations
  const GRID_COLS = 5;
  const GRID_ROWS = 5;

  const PHASES = [
    {
      id: 1,
      name: "Phase 1: First Connection",
      difficulty: "Easy",
      maxMoves: 6,
      startPos: { x: 0, y: 2 },
      pantographNodes: 2,
      obstacles: [],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
      ],
      targetDesc: "Target: Straight-Line Connection",
      introText:
        "Use Arrow Keys or Mouse to guide the pantograph and trace the straight-line blueprint onto the large wall.",
    },
    {
      id: 2,
      name: "Phase 2: Simple Tracing",
      difficulty: "Beginner+",
      maxMoves: 18,
      startPos: { x: 0, y: 1 },
      pantographNodes: 3,
      obstacles: [{ x: 1, y: 2 }],
      blueprint: [
        segKey(0, 1, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 2, 2),
        segKey(2, 2, 2, 3),
      ],
      targetDesc: "Target: L-Shaped Connection (Avoid Canal)",
      introText:
        "Trace the L-shaped blueprint using the 3-node pantograph. Navigate around the canal obstacle!",
    },
    {
      id: 3,
      name: "Phase 3: Double Connection",
      difficulty: "Moderate",
      maxMoves: 22,
      startPos: { x: 0, y: 1 },
      pantographNodes: 4,
      obstacles: [
        { x: 1, y: 2 },
        { x: 3, y: 1 },
      ],
      guidePoints: [
        { x: 2, y: 1 },
        { x: 2, y: 2 },
        { x: 4, y: 2 },
      ],
      blueprint: [
        segKey(0, 1, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 4, 2),
      ],
      targetDesc: "Target: Two Connected Paths (Avoid 2 Canals)",
      introText:
        "Connect both blueprint paths using the 4-node pantograph. Follow the highlighted guide points and avoid the two canals!",
    },
    {
      id: 4,
      name: "Phase 4: Canal Navigation",
      difficulty: "Challenging",
      maxMoves: 26,
      startPos: { x: 0, y: 0 },
      pantographNodes: 5,
      obstacles: [
        { x: 0, y: 1 },
        { x: 2, y: 0 },
        { x: 1, y: 3 },
        { x: 3, y: 1 },
        { x: 4, y: 2 },
        { x: 2, y: 4 },
      ],
      guidePoints: [
        { x: 1, y: 1 },
        { x: 2, y: 2 },
        { x: 3, y: 3 },
        { x: 4, y: 3 },
      ],
      blueprint: [
        segKey(0, 0, 1, 0),
        segKey(1, 0, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 3, 3),
        segKey(3, 3, 4, 3),
      ],
      targetDesc: "Target: Zigzag Canal Pathway",
      introText:
        "Navigate the 5-node pantograph through the narrow canal network and trace the zigzag blueprint!",
    },
    {
      id: 5,
      name: "Phase 5: Perfect Blueprint",
      difficulty: "Stage 1 Finale",
      maxMoves: 30,
      startPos: { x: 0, y: 2 },
      pantographNodes: 6,
      allowDiagonal: true,
      ordered: true,
      obstacles: [
        { x: 0, y: 1 },
        { x: 0, y: 3 },
        { x: 4, y: 1 },
        { x: 4, y: 3 },
      ],
      guidePoints: [
        { x: 1, y: 2 },
        { x: 1, y: 1 },
        { x: 3, y: 1 },
        { x: 2, y: 2 },
        { x: 3, y: 3 },
        { x: 1, y: 3 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 3, 1),
        segKey(3, 1, 2, 2),
        segKey(2, 2, 3, 3),
        segKey(3, 3, 2, 3),
        segKey(2, 3, 1, 3),
        segKey(1, 3, 1, 2),
      ],
      targetDesc: "Target: Geometric Blueprint (In Order)",
      introText:
        "Complete the geometric blueprint in exact order using the 6-node pantograph. Mouse supports diagonal moves!",
    },
    {
      id: 6,
      name: "Phase 6: Multiple Nodes",
      difficulty: "Intermediate",
      maxMoves: 35,
      startPos: { x: 0, y: 2 },
      pantographNodes: 7,
      allowDiagonal: true,
      ordered: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 0, y: 4 },
        { x: 2, y: 2 },
        { x: 4, y: 0 },
        { x: 4, y: 4 },
      ],
      guidePoints: [
        { x: 1, y: 2 },
        { x: 3, y: 1 },
        { x: 4, y: 2 },
        { x: 1, y: 3 },
      ],
      branches: [
        { name: "Path A", count: 4 },
        { name: "Path B", count: 2 },
        { name: "Path C", count: 3 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 3, 1),
        segKey(3, 1, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(3, 2, 3, 3),
        segKey(3, 3, 2, 3),
        segKey(2, 3, 1, 3),
      ],
      targetDesc: "Target: 3 Branching Pathways (In Order)",
      introText:
        "Control the 7-node pantograph to connect all three branching pathways in sequence without crossing canal obstacles!",
    },
    {
      id: 7,
      name: "Phase 7: Narrow Passage",
      difficulty: "Intermediate+",
      maxMoves: 38,
      startPos: { x: 0, y: 0 },
      pantographNodes: 8,
      allowDiagonal: true,
      ordered: true,
      obstacles: [
        { x: 0, y: 1 },
        { x: 1, y: 1 },
        { x: 2, y: 0 },
        { x: 3, y: 0 },
        { x: 0, y: 3 },
        { x: 1, y: 4 },
        { x: 3, y: 2 },
        { x: 4, y: 4 },
      ],
      guidePoints: [
        { x: 2, y: 1 },
        { x: 1, y: 3 },
        { x: 3, y: 4 },
        { x: 4, y: 2 },
        { x: 3, y: 1 },
      ],
      blueprint: [
        segKey(0, 0, 1, 0),
        segKey(1, 0, 2, 1),
        segKey(2, 1, 2, 2),
        segKey(2, 2, 1, 3),
        segKey(1, 3, 2, 4),
        segKey(2, 4, 3, 4),
        segKey(3, 4, 4, 3),
        segKey(4, 3, 4, 2),
        segKey(4, 2, 3, 1),
      ],
      targetDesc: "Target: Narrow Canal Passage (In Order)",
      introText:
        "Thread the 8-node pantograph through narrow canal passages with sharp turns and diagonals. Watch for obstacle warnings!",
    },
    {
      id: 8,
      name: "Phase 8: Moving Mechanism",
      difficulty: "Advanced",
      maxMoves: 42,
      startPos: { x: 0, y: 2 },
      pantographNodes: 8,
      allowDiagonal: true,
      ordered: true,
      curved: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      movingPlatforms: [
        { x1: 1, y1: 2, x2: 3, y2: 2, period: 3.2, phase: 0 },
        { x1: 2, y1: 1, x2: 2, y2: 3, period: 3.6, phase: 1.5 },
      ],
      rotatingGates: [
        { x: 3, y: 1, period: 4.0, phase: 0 },
        { x: 1, y: 3, period: 4.0, phase: 2.0 },
      ],
      guidePoints: [
        { x: 2, y: 0 },
        { x: 2, y: 2 },
        { x: 2, y: 4 },
        { x: 3, y: 2 },
        { x: 4, y: 2 },
      ],
      blueprint: [
        segKey(0, 2, 1, 1),
        segKey(1, 1, 2, 0),
        segKey(2, 0, 3, 1),
        segKey(3, 1, 2, 2),
        segKey(2, 2, 1, 3),
        segKey(1, 3, 2, 4),
        segKey(2, 4, 3, 3),
        segKey(3, 3, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 4, 2),
      ],
      targetDesc: "Target: Intersecting & Curved Paths",
      introText:
        "Time your moves around moving platforms and rotating canal gates to complete the intersecting blueprint!",
    },
    {
      id: 9,
      name: "Phase 9: Limited Moves",
      difficulty: "Expert",
      maxMoves: 25,
      startPos: { x: 0, y: 2 },
      pantographNodes: 9,
      allowDiagonal: true,
      ordered: false,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
        { x: 2, y: 0 },
        { x: 2, y: 4 },
      ],
      guidePoints: [
        { x: 1, y: 1 },
        { x: 2, y: 2 },
        { x: 3, y: 3 },
        { x: 4, y: 2 },
      ],
      blueprint: [
        segKey(0, 2, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 3, 1),
        segKey(3, 1, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 2),
        segKey(2, 2, 1, 1),
        segKey(0, 2, 1, 3),
        segKey(1, 3, 2, 3),
        segKey(2, 3, 3, 3),
      ],
      targetDesc: "Target: Interconnected Geometry (25 Moves Max)",
      introText:
        "Plan your route carefully! Complete the interconnected geometric blueprint with only 25 moves using the 9-node pantograph.",
    },
    {
      id: 10,
      name: "Phase 10: Floodgate Challenge",
      difficulty: "Stage 2 Finale",
      maxMoves: 45,
      startPos: { x: 0, y: 2 },
      pantographNodes: 10,
      allowDiagonal: true,
      ordered: false,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 1, y: 4 },
        { x: 3, y: 0 },
      ],
      rotatingGates: [
        { x: 1, y: 2, period: 3.8, phase: 0 },
        { x: 2, y: 1, period: 4.4, phase: 1.4 },
        { x: 3, y: 3, period: 5.0, phase: 2.6 },
      ],
      guidePoints: [
        { x: 2, y: 2 },
        { x: 4, y: 2 },
        { x: 2, y: 0 },
        { x: 4, y: 4 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(2, 2, 2, 1),
        segKey(2, 1, 1, 1),
        segKey(1, 1, 1, 0),
        segKey(1, 0, 2, 0),
        segKey(2, 2, 2, 3),
        segKey(2, 3, 3, 3),
        segKey(3, 3, 3, 4),
        segKey(3, 4, 4, 4),
      ],
      targetDesc: "Target: Floodgate Network (45 Moves)",
      introText:
        "Navigate silted canal locks and timed floodgates using the 10-node pantograph. Watch for amber warnings before gates close!",
    },
    {
      id: 11,
      name: "Phase 11: Complex Blueprint",
      difficulty: "Advanced",
      maxMoves: 50,
      startPos: { x: 0, y: 2 },
      pantographNodes: 12,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 1, y: 4 },
        { x: 3, y: 4 },
      ],
      guidePoints: [
        { x: 2, y: 0 },
        { x: 3, y: 1 },
        { x: 3, y: 3 },
        { x: 1, y: 3 },
        { x: 4, y: 3 },
      ],
      branches: [
        { name: "Entry", count: 2 },
        { name: "Triangle", count: 3 },
        { name: "Square", count: 5 },
        { name: "Branch", count: 4 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 0),
        segKey(2, 0, 3, 1),
        segKey(3, 1, 2, 1),
        segKey(2, 1, 2, 2),
        segKey(2, 2, 3, 3),
        segKey(3, 3, 2, 3),
        segKey(2, 3, 1, 3),
        segKey(1, 3, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(4, 2, 4, 3),
      ],
      targetDesc: "Target: Complex Geometry (50 Moves)",
      introText:
        "Trace the complex geometric blueprint in exact sequence using the 12-node pantograph. A faint preview guides your route!",
    },
    {
      id: 12,
      name: "Phase 12: Braid Connection",
      difficulty: "Advanced+",
      maxMoves: 55,
      startPos: { x: 0, y: 2 },
      pantographNodes: 14,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
        { x: 2, y: 0 },
        { x: 2, y: 4 },
      ],
      guidePoints: [
        { x: 1, y: 1 },
        { x: 3, y: 1 },
        { x: 3, y: 3 },
        { x: 1, y: 3 },
        { x: 4, y: 2 },
      ],
      branches: [
        { name: "Braid 1", count: 4 },
        { name: "Braid 2", count: 4 },
        { name: "Braid 3", count: 4 },
        { name: "Braid 4", count: 4 },
      ],
      blueprint: [
        segKey(0, 2, 1, 1),
        segKey(1, 1, 2, 2),
        segKey(2, 2, 3, 1),
        segKey(3, 1, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 2),
        segKey(2, 2, 1, 3),
        segKey(1, 3, 0, 2),
        segKey(0, 2, 1, 2),
        segKey(1, 2, 2, 1),
        segKey(2, 1, 3, 2),
        segKey(3, 2, 2, 3),
        segKey(2, 3, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 4, 2),
      ],
      targetDesc: "Target: 4 Braided Pathways (55 Moves)",
      introText:
        "Connect all four braided pathways in sequence using the 14-node pantograph without breaking existing connections!",
    },
    {
      id: 13,
      name: "Phase 13: Silted Locks",
      difficulty: "Very Hard",
      maxMoves: 60,
      startPos: { x: 0, y: 2 },
      pantographNodes: 15,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      obstacles: [
        { x: 1, y: 2 },
        { x: 2, y: 1 },
        { x: 3, y: 2 },
        { x: 2, y: 3 },
        { x: 0, y: 0 },
        { x: 4, y: 4 },
      ],
      guidePoints: [
        { x: 0, y: 1 },
        { x: 1, y: 0 },
        { x: 3, y: 0 },
        { x: 4, y: 1 },
        { x: 4, y: 3 },
        { x: 3, y: 4 },
        { x: 1, y: 4 },
      ],
      branches: [
        { name: "Lock 1", count: 4 },
        { name: "Lock 2", count: 4 },
        { name: "Lock 3", count: 4 },
        { name: "Lock 4", count: 4 },
      ],
      blueprint: [
        segKey(0, 2, 0, 1),
        segKey(0, 1, 1, 0),
        segKey(1, 0, 2, 0),
        segKey(2, 0, 3, 0),
        segKey(3, 0, 4, 1),
        segKey(4, 1, 4, 2),
        segKey(4, 2, 4, 3),
        segKey(4, 3, 3, 4),
        segKey(3, 4, 2, 4),
        segKey(2, 4, 1, 4),
        segKey(1, 4, 0, 3),
        segKey(0, 3, 0, 2),
        segKey(0, 2, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 3, 2),
        segKey(3, 2, 3, 3),
        segKey(3, 3, 4, 2),
      ],
      targetDesc: "Target: Alternative Routes Around Silted Locks",
      introText:
        "Navigate around permanently silted canal locks using the 15-node pantograph. Follow blue available paths and avoid red blocked locks!",
    },
    {
      id: 14,
      name: "Phase 14: Precision Challenge",
      difficulty: "Very Hard",
      maxMoves: 65,
      startPos: { x: 0, y: 2 },
      pantographNodes: 16,
      allowDiagonal: true,
      ordered: false,
      preview: true,
      precisionMode: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      guidePoints: [
        { x: 2, y: 0 },
        { x: 4, y: 2 },
        { x: 2, y: 4 },
        { x: 2, y: 2 },
      ],
      blueprint: [
        segKey(0, 2, 1, 1),
        segKey(1, 1, 2, 0),
        segKey(2, 0, 3, 1),
        segKey(3, 1, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 4),
        segKey(2, 4, 1, 3),
        segKey(1, 3, 0, 2),
        segKey(0, 2, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 2, 1),
        segKey(2, 1, 2, 0),
        segKey(2, 2, 2, 3),
        segKey(2, 3, 2, 4),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 4, 2),
      ],
      targetDesc: "Target: Symmetrical Precision (65 Moves)",
      introText:
        "Trace the symmetrical blueprint with exact precision using the 16-node pantograph. Aligned lines glow green!",
    },
    {
      id: 15,
      name: "Phase 15: Multi-Node Puzzle",
      difficulty: "Stage 3 Finale",
      maxMoves: 70,
      startPos: { x: 0, y: 2 },
      pantographNodes: 18,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      movingPlatforms: [
        { x1: 1, y1: 2, x2: 3, y2: 2, period: 3.4, phase: 0 },
      ],
      rotatingGates: [
        { x: 2, y: 1, period: 4.2, phase: 0.8 },
        { x: 2, y: 3, period: 4.2, phase: 2.9 },
      ],
      guidePoints: [
        { x: 1, y: 1 },
        { x: 3, y: 1 },
        { x: 4, y: 2 },
        { x: 3, y: 3 },
        { x: 1, y: 3 },
      ],
      branches: [
        { name: "Path 1", count: 4 },
        { name: "Path 2", count: 4 },
        { name: "Path 3", count: 4 },
        { name: "Path 4", count: 4 },
        { name: "Path 5", count: 4 },
      ],
      blueprint: [
        segKey(0, 2, 0, 1),
        segKey(0, 1, 1, 0),
        segKey(1, 0, 2, 0),
        segKey(2, 0, 3, 0),
        segKey(3, 0, 4, 1),
        segKey(4, 1, 4, 2),
        segKey(4, 2, 4, 3),
        segKey(4, 3, 3, 4),
        segKey(3, 4, 2, 4),
        segKey(2, 4, 1, 4),
        segKey(1, 4, 0, 3),
        segKey(0, 3, 0, 2),
        segKey(0, 2, 1, 1),
        segKey(1, 1, 2, 2),
        segKey(2, 2, 3, 1),
        segKey(3, 1, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 2),
        segKey(2, 2, 1, 3),
        segKey(1, 3, 0, 2),
      ],
      targetDesc: "Target: 5 Interconnected Pathways (70 Moves)",
      introText:
        "Coordinate the 18-node pantograph across all five pathways in order, avoiding moving platforms and floodgates!",
    },
    {
      id: 16,
      name: "Phase 16: Rapid Repositioning",
      difficulty: "Expert",
      maxMoves: 75,
      startPos: { x: 0, y: 2 },
      pantographNodes: 20,
      allowDiagonal: true,
      ordered: false,
      preview: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      movingPlatforms: [
        { x1: 1, y1: 1, x2: 3, y2: 1, period: 3.2, phase: 0 },
        { x1: 1, y1: 3, x2: 3, y2: 3, period: 3.6, phase: 1.8 },
      ],
      rotatingGates: [
        { x: 2, y: 2, period: 4.0, phase: 0.5 },
      ],
      repositionZones: [
        { x: 0, y: 2, toX: 4, toY: 2 },
        { x: 4, y: 2, toX: 0, toY: 2 },
        { x: 2, y: 0, toX: 2, toY: 4 },
        { x: 2, y: 4, toX: 2, toY: 0 },
      ],
      guidePoints: [
        { x: 1, y: 2 },
        { x: 3, y: 2 },
        { x: 2, y: 1 },
        { x: 2, y: 3 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 0),
        segKey(2, 0, 3, 1),
        segKey(3, 1, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 4),
        segKey(2, 4, 1, 3),
        segKey(1, 3, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(2, 0, 2, 1),
        segKey(2, 1, 2, 2),
        segKey(2, 2, 2, 3),
        segKey(2, 3, 2, 4),
      ],
      targetDesc: "Target: Rapid Repositioning (75 Moves)",
      introText:
        "Use the violet repositioning zones to warp between opposite canal sides and complete the 20-node blueprint!",
    },
    {
      id: 17,
      name: "Phase 17: Restricted Movement",
      difficulty: "Expert+",
      maxMoves: 55,
      startPos: { x: 0, y: 2 },
      pantographNodes: 22,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
        { x: 2, y: 2 },
      ],
      oneWayEdges: [
        { from: "1,1", to: "2,1" },
        { from: "3,1", to: "3,2" },
        { from: "3,3", to: "2,3" },
        { from: "1,3", to: "1,2" },
      ],
      guidePoints: [
        { x: 1, y: 1 },
        { x: 3, y: 1 },
        { x: 3, y: 3 },
        { x: 1, y: 3 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 3, 1),
        segKey(3, 1, 3, 2),
        segKey(3, 2, 3, 3),
        segKey(3, 3, 2, 3),
        segKey(2, 3, 1, 3),
        segKey(1, 3, 1, 2),
        segKey(1, 2, 0, 1),
        segKey(0, 1, 1, 0),
        segKey(1, 0, 2, 0),
        segKey(2, 0, 3, 0),
        segKey(3, 0, 4, 1),
        segKey(4, 1, 4, 2),
        segKey(4, 2, 4, 3),
      ],
      targetDesc: "Target: One-Way Restricted Canals (55 Moves)",
      introText:
        "Follow the one-way canal arrows and avoid restricted zones using the 22-node pantograph!",
    },
    {
      id: 18,
      name: "Phase 18: Complex Floodgates",
      difficulty: "Master",
      maxMoves: 80,
      startPos: { x: 0, y: 2 },
      pantographNodes: 24,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      rotatingGates: [
        { x: 1, y: 2, period: 3.6, phase: 0 },
        { x: 2, y: 1, period: 4.4, phase: 1.2 },
        { x: 3, y: 2, period: 5.0, phase: 2.5 },
        { x: 2, y: 3, period: 4.0, phase: 3.1 },
      ],
      guidePoints: [
        { x: 1, y: 1 },
        { x: 3, y: 1 },
        { x: 4, y: 2 },
        { x: 3, y: 3 },
        { x: 1, y: 3 },
      ],
      branches: [
        { name: "West", count: 4 },
        { name: "North", count: 4 },
        { name: "East", count: 4 },
        { name: "South", count: 4 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 2, 0),
        segKey(2, 0, 3, 1),
        segKey(3, 1, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 3),
        segKey(2, 3, 2, 4),
        segKey(2, 4, 1, 3),
        segKey(1, 3, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(2, 2, 2, 1),
        segKey(2, 2, 2, 3),
      ],
      targetDesc: "Target: Dynamic Floodgate Network (80 Moves)",
      introText:
        "Navigate four timed floodgates and silted locks using the 24-node pantograph. Watch the gate countdown rings!",
    },
    {
      id: 19,
      name: "Phase 19: Double Blueprint",
      difficulty: "Expert+",
      maxMoves: 90,
      startPos: { x: 0, y: 2 },
      pantographNodes: 26,
      allowDiagonal: true,
      ordered: false,
      preview: true,
      doubleBlueprint: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      rotatingGates: [
        { x: 2, y: 1, period: 4.0, phase: 0 },
        { x: 2, y: 3, period: 4.6, phase: 1.8 },
      ],
      guidePoints: [
        { x: 1, y: 1 },
        { x: 3, y: 1 },
        { x: 3, y: 3 },
        { x: 1, y: 3 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 3, 1),
        segKey(1, 2, 1, 3),
        segKey(1, 3, 2, 3),
        segKey(2, 3, 3, 3),
        segKey(3, 3, 4, 2),
      ],
      blueprintB: [
        segKey(0, 2, 1, 1),
        segKey(1, 1, 2, 0),
        segKey(2, 0, 3, 1),
        segKey(3, 1, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 4),
        segKey(2, 4, 1, 3),
        segKey(1, 3, 0, 2),
      ],
      targetDesc: "Target: Blueprint A & B (90 Moves)",
      introText:
        "Complete Blueprint A first to unlock Blueprint B, then complete both using the 26-node pantograph!",
    },
    {
      id: 20,
      name: "Phase 20: Expert Pantograph",
      difficulty: "Stage 4 Finale",
      maxMoves: 100,
      startPos: { x: 0, y: 2 },
      pantographNodes: 30,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      movingPlatforms: [
        { x1: 1, y1: 1, x2: 3, y2: 1, period: 3.4, phase: 0 },
        { x1: 1, y1: 3, x2: 3, y2: 3, period: 3.8, phase: 1.9 },
      ],
      rotatingGates: [
        { x: 2, y: 2, period: 4.2, phase: 0.6 },
      ],
      guidePoints: [
        { x: 1, y: 1 },
        { x: 3, y: 1 },
        { x: 4, y: 2 },
        { x: 3, y: 3 },
        { x: 1, y: 3 },
      ],
      branches: [
        { name: "N1", count: 4 },
        { name: "N2", count: 4 },
        { name: "N3", count: 4 },
        { name: "N4", count: 4 },
        { name: "N5", count: 4 },
        { name: "N6", count: 4 },
      ],
      blueprint: [
        segKey(0, 2, 0, 1),
        segKey(0, 1, 1, 0),
        segKey(1, 0, 2, 0),
        segKey(2, 0, 3, 0),
        segKey(3, 0, 4, 1),
        segKey(4, 1, 4, 2),
        segKey(4, 2, 4, 3),
        segKey(4, 3, 3, 4),
        segKey(3, 4, 2, 4),
        segKey(2, 4, 1, 4),
        segKey(1, 4, 0, 3),
        segKey(0, 3, 0, 2),
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 1),
        segKey(2, 1, 3, 1),
        segKey(3, 1, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 3),
        segKey(2, 3, 1, 3),
        segKey(1, 3, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
      ],
      targetDesc: "Target: 6 Canal Networks (100 Moves)",
      introText:
        "Master the 30-node pantograph across all six canal networks in sequence, timing moving platforms and floodgates!",
    },
    {
      id: 21,
      name: "Phase 21: The Hidden Canal",
      difficulty: "Master+",
      maxMoves: 105,
      startPos: { x: 0, y: 2 },
      pantographNodes: 30,
      allowDiagonal: true,
      ordered: true,
      preview: false,
      hiddenMode: true,
      hiddenStartIdx: 8,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      rotatingGates: [
        { x: 2, y: 1, period: 4.0, phase: 0 },
        { x: 2, y: 3, period: 4.6, phase: 2.1 },
      ],
      guidePoints: [
        { x: 1, y: 1 },
        { x: 3, y: 1 },
        { x: 4, y: 2 },
        { x: 3, y: 3 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 0),
        segKey(2, 0, 3, 1),
        segKey(3, 1, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 4),
        segKey(2, 4, 1, 3),
        segKey(1, 3, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
      ],
      targetDesc: "Target: Secret Canal Blueprint (105 Moves)",
      introText:
        "Complete visible canal sections to reveal the hidden blueprint pathways, then finish all 12 connections!",
    },
    {
      id: 22,
      name: "Phase 22: Hydra Network",
      difficulty: "Master+",
      maxMoves: 110,
      startPos: { x: 0, y: 2 },
      pantographNodes: 32,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      rotatingGates: [
        { x: 2, y: 1, period: 4.0, phase: 0 },
        { x: 2, y: 3, period: 4.5, phase: 1.5 },
      ],
      guidePoints: [
        { x: 1, y: 2 },
        { x: 2, y: 2 },
        { x: 3, y: 2 },
        { x: 4, y: 2 },
      ],
      branches: [
        { name: "H1", count: 3 },
        { name: "H2", count: 3 },
        { name: "H3", count: 3 },
        { name: "H4", count: 3 },
        { name: "H5", count: 3 },
        { name: "H6", count: 3 },
        { name: "H7", count: 3 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 1, 1),
        segKey(1, 1, 2, 0),
        segKey(2, 0, 3, 1),
        segKey(3, 1, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 4),
        segKey(2, 4, 1, 3),
        segKey(1, 3, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 2, 1),
        segKey(2, 1, 1, 1),
        segKey(1, 1, 2, 2),
        segKey(2, 2, 3, 3),
        segKey(3, 3, 2, 3),
        segKey(2, 3, 1, 3),
        segKey(1, 3, 2, 2),
        segKey(2, 2, 2, 1),
        segKey(2, 1, 3, 1),
      ],
      targetDesc: "Target: 7 Hydra Networks (110 Moves)",
      introText:
        "Connect all seven Hydra canal networks in order using the 32-node pantograph!",
    },
    {
      id: 23,
      name: "Phase 23: Final Precision",
      difficulty: "Grandmaster",
      maxMoves: 115,
      startPos: { x: 0, y: 2 },
      pantographNodes: 34,
      allowDiagonal: true,
      ordered: false,
      preview: true,
      precisionMode: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      movingPlatforms: [
        { x1: 1, y1: 1, x2: 3, y2: 1, period: 3.6, phase: 0 },
      ],
      rotatingGates: [
        { x: 2, y: 3, period: 4.4, phase: 1.5 },
      ],
      guidePoints: [
        { x: 1, y: 2 },
        { x: 2, y: 2 },
        { x: 3, y: 2 },
        { x: 2, y: 0 },
        { x: 2, y: 4 },
      ],
      blueprint: [
        segKey(0, 2, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(2, 0, 2, 1),
        segKey(2, 1, 2, 2),
        segKey(2, 2, 2, 3),
        segKey(2, 3, 2, 4),
        segKey(0, 2, 1, 1),
        segKey(1, 1, 2, 0),
        segKey(2, 0, 3, 1),
        segKey(3, 1, 4, 2),
        segKey(4, 2, 3, 3),
        segKey(3, 3, 2, 4),
        segKey(2, 4, 1, 3),
        segKey(1, 3, 0, 2),
      ],
      targetDesc: "Target: 100% Precision (Press Z to Zoom)",
      introText:
        "Achieve 100% alignment accuracy with the 34-node pantograph. Press Z to toggle precision zoom!",
    },
    {
      id: 24,
      name: "Phase 24: Ultimate Floodgate",
      difficulty: "Grandmaster+",
      maxMoves: 120,
      startPos: { x: 0, y: 2 },
      pantographNodes: 36,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      movingPlatforms: [
        { x1: 1, y1: 1, x2: 3, y2: 1, period: 3.4, phase: 0 },
        { x1: 1, y1: 3, x2: 3, y2: 3, period: 3.8, phase: 1.9 },
      ],
      rotatingGates: [
        { x: 2, y: 2, period: 4.0, phase: 0 },
        { x: 1, y: 2, period: 4.6, phase: 1.4 },
        { x: 3, y: 2, period: 4.6, phase: 2.8 },
      ],
      guidePoints: [
        { x: 1, y: 2 },
        { x: 2, y: 2 },
        { x: 3, y: 2 },
        { x: 4, y: 2 },
      ],
      branches: [
        { name: "G1", count: 3 },
        { name: "G2", count: 3 },
        { name: "G3", count: 3 },
        { name: "G4", count: 3 },
        { name: "G5", count: 3 },
        { name: "G6", count: 3 },
        { name: "G7", count: 3 },
        { name: "G8", count: 3 },
      ],
      blueprint: [
        segKey(0, 2, 0, 1),
        segKey(0, 1, 1, 0),
        segKey(1, 0, 2, 0),
        segKey(2, 0, 3, 0),
        segKey(3, 0, 4, 1),
        segKey(4, 1, 4, 2),
        segKey(4, 2, 4, 3),
        segKey(4, 3, 3, 4),
        segKey(3, 4, 2, 4),
        segKey(2, 4, 1, 4),
        segKey(1, 4, 0, 3),
        segKey(0, 3, 0, 2),
        segKey(0, 2, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(2, 0, 2, 1),
        segKey(2, 1, 2, 2),
        segKey(2, 2, 2, 3),
        segKey(2, 3, 2, 4),
        segKey(1, 1, 2, 2),
        segKey(2, 2, 3, 3),
        segKey(3, 1, 2, 2),
        segKey(2, 2, 1, 3),
      ],
      targetDesc: "Target: 8 Floodgate Pathways (120 Moves)",
      introText:
        "Master the central floodgate system and 36-node pantograph across all eight canal pathways!",
    },
    {
      id: 25,
      name: "Phase 25: Hydra Master",
      difficulty: "FINAL LEVEL",
      maxMoves: 150,
      startPos: { x: 0, y: 2 },
      pantographNodes: 40,
      allowDiagonal: true,
      ordered: true,
      preview: true,
      hiddenMode: true,
      hiddenStartIdx: 18,
      obstacles: [
        { x: 0, y: 0 },
        { x: 4, y: 0 },
        { x: 0, y: 4 },
        { x: 4, y: 4 },
      ],
      movingPlatforms: [
        { x1: 1, y1: 1, x2: 3, y2: 1, period: 3.6, phase: 0 },
        { x1: 1, y1: 3, x2: 3, y2: 3, period: 4.0, phase: 2.0 },
      ],
      rotatingGates: [
        { x: 2, y: 2, period: 4.2, phase: 0 },
        { x: 1, y: 2, period: 4.8, phase: 1.5 },
        { x: 3, y: 2, period: 4.8, phase: 3.0 },
      ],
      oneWayEdges: [
        { from: "0,2", to: "0,1" },
        { from: "4,2", to: "4,3" },
      ],
      guidePoints: [
        { x: 1, y: 2 },
        { x: 2, y: 2 },
        { x: 3, y: 2 },
        { x: 4, y: 2 },
      ],
      branches: [
        { name: "Sec A", count: 6 },
        { name: "Sec B", count: 6 },
        { name: "Sec C", count: 6 },
        { name: "Sec D", count: 6 },
      ],
      blueprint: [
        segKey(0, 2, 0, 1),
        segKey(0, 1, 1, 0),
        segKey(1, 0, 2, 0),
        segKey(2, 0, 3, 0),
        segKey(3, 0, 4, 1),
        segKey(4, 1, 4, 2),
        segKey(4, 2, 4, 3),
        segKey(4, 3, 3, 4),
        segKey(3, 4, 2, 4),
        segKey(2, 4, 1, 4),
        segKey(1, 4, 0, 3),
        segKey(0, 3, 0, 2),
        segKey(0, 2, 1, 2),
        segKey(1, 2, 2, 2),
        segKey(2, 2, 3, 2),
        segKey(3, 2, 4, 2),
        segKey(2, 0, 2, 1),
        segKey(2, 1, 2, 2),
        segKey(2, 2, 2, 3),
        segKey(2, 3, 2, 4),
        segKey(1, 1, 2, 2),
        segKey(2, 2, 3, 3),
        segKey(3, 1, 2, 2),
        segKey(2, 2, 1, 3),
      ],
      targetDesc: "Target: Hydra Master (4 Sections, 150 Moves)",
      introText:
        "Complete Sections A–D in order using the 40-node pantograph. Master every mechanic to become Hydra Master!",
    },
  ];

  // Canvas coordinates are CSS pixels; the board is rebuilt on every resize.
  let MINI_GRID = { x: 95, y: 165, cell: 54 };
  let WALL_GRID = { x: 565, y: 100, cell: 95 };
  let MINI_PANEL = { x: 45, y: 95, w: 320, h: 340 };
  let WALL_PANEL = { x: 500, y: 35, w: 520, h: 495 };
  let cssWidth = 1100;
  let cssHeight = 580;
  let pixelRatio = 1;

  // Game state
  let currentPhaseIdx = 0;
  let gameState = "ready"; // "ready" | "playing" | "won" | "lost"
  let movesLeft = PHASES[0].maxMoves;
  let score = 0;
  let playerPos = { ...PHASES[0].startPos };
  let tracedSegments = new Set();
  let tracedSegmentsB = new Set();
  let activeBlueprint = "A"; // "A" | "B"
  let completedA = false;
  let orderedProgress = 0;
  let phaseStartTime = Date.now();
  let sectionBursts = [];
  let isDragging = false;
  let successAnim = 0;

  // Smooth visual interpolation for the pantograph nodes
  let animTime = 0;
  const animationStartTime = performance.now();
  let guideVisual = gridToScreen(MINI_GRID, playerPos.x, playerPos.y);
  let stylusVisual = gridToScreen(WALL_GRID, playerPos.x, playerPos.y);

  function getAnimationTime() {
    return (performance.now() - animationStartTime) / 1000;
  }

  function currentPhase() {
    return PHASES[currentPhaseIdx];
  }

  function isGateClosed(gate) {
    const time = getAnimationTime();
    return Math.sin((time / gate.period) * Math.PI * 2 + gate.phase) > 0.25;
  }

  function getPlatformPos(plat) {
    const time = getAnimationTime();
    const t = (Math.sin((time / plat.period) * Math.PI * 2 + plat.phase) + 1) / 2;
    return {
      x: Math.round(plat.x1 + (plat.x2 - plat.x1) * t),
      y: Math.round(plat.y1 + (plat.y2 - plat.y1) * t),
    };
  }

  function isObstacle(gx, gy) {
    const phase = currentPhase();
    if (phase.obstacles.some((o) => o.x === gx && o.y === gy)) return true;
    if ((phase.rotatingGates || []).some((g) => g.x === gx && g.y === gy && isGateClosed(g))) {
      return true;
    }
    if ((phase.movingPlatforms || []).some((p) => {
      const pos = getPlatformPos(p);
      return pos.x === gx && pos.y === gy;
    })) {
      return true;
    }
    return false;
  }

  function segKey(x1, y1, x2, y2) {
    if (x1 < x2 || (x1 === x2 && y1 < y2)) {
      return `${x1},${y1}-${x2},${y2}`;
    }
    return `${x2},${y2}-${x1},${y1}`;
  }

  function parseSegKey(key) {
    const [a, b] = key.split("-");
    const [x1, y1] = a.split(",").map(Number);
    const [x2, y2] = b.split(",").map(Number);
    return { x1, y1, x2, y2 };
  }

  function gridToScreen(grid, gx, gy) {
    return {
      x: grid.x + gx * grid.cell,
      y: grid.y + gy * grid.cell,
    };
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    cssWidth = rect.width;
    cssHeight = rect.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssWidth * pixelRatio);
    canvas.height = Math.round(cssHeight * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    const compact = cssWidth < 680;
    if (compact) {
      MINI_PANEL = { x: 12, y: 12, w: cssWidth - 24, h: 118 };
      WALL_PANEL = { x: 12, y: 140, w: cssWidth - 24, h: cssHeight - 152 };
      const miniCell = Math.max(12, Math.min(20, (MINI_PANEL.w - 110) / 4, (MINI_PANEL.h - 42) / 4));
      MINI_GRID = {
        x: MINI_PANEL.x + (MINI_PANEL.w - miniCell * (GRID_COLS - 1)) / 2,
        y: MINI_PANEL.y + 31,
        cell: miniCell,
      };
    } else {
      const margin = 22;
      const gap = 18;
      const leftWidth = Math.max(270, cssWidth * 0.31);
      MINI_PANEL = { x: margin, y: margin, w: leftWidth, h: cssHeight - margin * 2 };
      WALL_PANEL = {
        x: MINI_PANEL.x + MINI_PANEL.w + gap,
        y: margin,
        w: cssWidth - MINI_PANEL.x - MINI_PANEL.w - gap - margin,
        h: cssHeight - margin * 2,
      };
      const miniCell = Math.min((MINI_PANEL.w - 70) / 4, (MINI_PANEL.h - 120) / 4);
      MINI_GRID = {
        x: MINI_PANEL.x + (MINI_PANEL.w - miniCell * (GRID_COLS - 1)) / 2,
        y: MINI_PANEL.y + (MINI_PANEL.h - miniCell * (GRID_ROWS - 1)) / 2 + 25,
        cell: miniCell,
      };
    }

    const wallCell = Math.max(24, Math.min(
      compact ? 66 : 100,
      (WALL_PANEL.w - (compact ? 54 : 86)) / (GRID_COLS - 1),
      (WALL_PANEL.h - (compact ? 90 : 110)) / (GRID_ROWS - 1),
    ));
    WALL_GRID = {
      x: WALL_PANEL.x + (WALL_PANEL.w - wallCell * (GRID_COLS - 1)) / 2,
      y: WALL_PANEL.y + (WALL_PANEL.h - wallCell * (GRID_ROWS - 1)) / 2 + (compact ? 20 : 28),
      cell: wallCell,
    };
  }

  function screenToNearestGrid(grid, sx, sy, maxDist) {
    const gx = Math.round((sx - grid.x) / grid.cell);
    const gy = Math.round((sy - grid.y) / grid.cell);
    if (gx < 0 || gx >= GRID_COLS || gy < 0 || gy >= GRID_ROWS) return null;
    const pt = gridToScreen(grid, gx, gy);
    const dist = Math.hypot(sx - pt.x, sy - pt.y);
    return dist <= maxDist ? { x: gx, y: gy } : null;
  }

  function updateHUD(refunded = false) {
    const phase = currentPhase();
    phaseSubtitle.textContent = phase.name;
    diffPill.textContent = phase.difficulty;
    budgetDisplay.textContent = `${movesLeft} / ${phase.maxMoves}`;
    budgetDisplay.classList.remove("low", "refunded");
    if (refunded) {
      budgetDisplay.classList.add("refunded");
    } else if (movesLeft <= (phase.id >= 25 ? 10 : 5) && gameState === "playing") {
      budgetDisplay.classList.add("low");
    }
    const matchedCount = phase.ordered
      ? orderedProgress
      : phase.blueprint.filter((seg) => tracedSegments.has(seg)).length;
    const pct = Math.round((matchedCount / phase.blueprint.length) * 100);
    if (phase.doubleBlueprint) {
      const aDone = phase.blueprint.filter((s) => tracedSegments.has(s)).length;
      const bDone = phase.blueprintB.filter((s) => tracedSegmentsB.has(s)).length;
      progressDisplay.textContent = `A:${aDone}/${phase.blueprint.length} B:${bDone}/${phase.blueprintB.length}`;
      const totalPct = Math.round(((aDone + bDone) / (phase.blueprint.length + phase.blueprintB.length)) * 100);
      progressBar.style.width = `${totalPct}%`;
      scoreDisplay.textContent = String(score);
      nextPhaseBtn.disabled = gameState !== "won";
      return;
    }
    if (phase.branches) {
      let rem = matchedCount;
      const parts = phase.branches.map((b, idx) => {
        const done = Math.min(b.count, Math.max(0, rem));
        rem -= done;
        return `${String.fromCharCode(65 + idx)}:${done}/${b.count}`;
      });
      progressDisplay.textContent = parts.join(" ");
    } else if (phase.hiddenMode) {
      const hiddenTotal = phase.blueprint.length - phase.hiddenStartIdx;
      const discovered = Math.max(0, orderedProgress - phase.hiddenStartIdx);
      progressDisplay.textContent = `${orderedProgress}/${phase.blueprint.length} (Disc: ${discovered}/${hiddenTotal})`;
    } else if (phase.precisionMode) {
      const precision = tracedSegments.size === 0 ? 100 : Math.round((matchedCount / tracedSegments.size) * 100);
      progressDisplay.textContent = `${matchedCount}/${phase.blueprint.length} (${precision}% Acc)`;
    } else {
      progressDisplay.textContent = `${matchedCount} / ${phase.blueprint.length} (${pct}%)`;
    }
    progressBar.style.width = `${pct}%`;
    scoreDisplay.textContent = String(score);
    nextPhaseBtn.disabled = gameState !== "won";
  }

  function showBanner(type, title, message, buttons = []) {
    bannerContent.className = "banner-content";
    if (type) bannerContent.classList.add(type);
    bannerTitle.textContent = title;
    bannerMessage.textContent = message;
    bannerActions.innerHTML = "";
    buttons.forEach(({ label, className, onClick }) => {
      const btn = document.createElement("button");
      btn.className = `btn ${className}`;
      btn.textContent = label;
      btn.addEventListener("click", onClick);
      bannerActions.appendChild(btn);
    });
    statusBanner.classList.remove("hidden");
  }

  function hideBanner() {
    statusBanner.classList.add("hidden");
  }

  function saveCompletedPhase(phaseId) {
    try {
      const saved = JSON.parse(localStorage.getItem("g1366_progress") || "{}");
      saved.highestCompleted = Math.max(saved.highestCompleted || 0, phaseId);
      saved.lastScore = score;
      localStorage.setItem("g1366_progress", JSON.stringify(saved));
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  function startPhase(phaseIdx = currentPhaseIdx) {
    currentPhaseIdx = phaseIdx;
    const phase = currentPhase();
    gameState = "playing";
    movesLeft = phase.maxMoves;
    playerPos = { ...phase.startPos };
    tracedSegments.clear();
    tracedSegmentsB.clear();
    activeBlueprint = "A";
    completedA = false;
    orderedProgress = 0;
    phaseStartTime = Date.now();
    sectionBursts = [];
    successAnim = 0;
    guideVisual = gridToScreen(MINI_GRID, playerPos.x, playerPos.y);
    stylusVisual = gridToScreen(WALL_GRID, playerPos.x, playerPos.y);
    hideBanner();
    updateHUD(false);
  }

  function showMainMenu() {
    currentPhaseIdx = 0;
    gameState = "ready";
    const phase = currentPhase();
    movesLeft = phase.maxMoves;
    playerPos = { ...phase.startPos };
    tracedSegments.clear();
    successAnim = 0;
    updateHUD(false);
    showBanner("", phase.name, phase.introText, [
      {
        label: "Start Phase 1",
        className: "btn-primary",
        onClick: () => startPhase(0),
      },
    ]);
  }

  function goToNextPhase() {
    if (currentPhaseIdx < PHASES.length - 1) {
      startPhase(currentPhaseIdx + 1);
    } else {
      showBanner(
        "success",
        "HYDRA MASTER – COMPLETE!",
        `All 25 Phases Completed (100%)! Final Score: ${score}.`,
        [
          {
            label: "Play Again",
            className: "btn-primary",
            onClick: () => startPhase(0),
          },
          {
            label: "Restart Level",
            className: "btn-secondary",
            onClick: () => startPhase(24),
          },
          {
            label: "Main Menu",
            className: "btn-secondary",
            onClick: showMainMenu,
          },
        ]
      );
    }
  }

  function checkWinCondition() {
    const phase = currentPhase();
    if (phase.doubleBlueprint) {
      return (
        completedA &&
        tracedSegmentsB.size === phase.blueprintB.length &&
        phase.blueprintB.every((s) => tracedSegmentsB.has(s))
      );
    }
    const bp = phase.blueprint;
    if (phase.ordered) {
      return orderedProgress === bp.length && tracedSegments.size === bp.length;
    }
    if (tracedSegments.size !== bp.length) return false;
    return bp.every((seg) => tracedSegments.has(seg));
  }

  function attemptMove(dx, dy) {
    if (gameState !== "playing") return;
    const phase = currentPhase();
    const manhattan = Math.abs(dx) + Math.abs(dy);
    const isDiag = phase.allowDiagonal && Math.abs(dx) === 1 && Math.abs(dy) === 1;
    if (manhattan !== 1 && !isDiag) return;

    const nx = playerPos.x + dx;
    const ny = playerPos.y + dy;
    if (nx < 0 || nx >= GRID_COLS || ny < 0 || ny >= GRID_ROWS) return;
    if (isObstacle(nx, ny)) return;
    if (movesLeft <= 0) return;

    // One-way canal passage check (Phase 17+)
    const fromStr = `${playerPos.x},${playerPos.y}`;
    const toStr = `${nx},${ny}`;
    const blockedReverse = (phase.oneWayEdges || []).some(
      (e) => e.from === toStr && e.to === fromStr
    );
    if (blockedReverse) return;

    // Valid move: deduct 1 from movement budget and trace segment
    movesLeft -= 1;
    const key = segKey(playerPos.x, playerPos.y, nx, ny);
    const activeSet = phase.doubleBlueprint && activeBlueprint === "B" ? tracedSegmentsB : tracedSegments;
    activeSet.add(key);
    playerPos = { x: nx, y: ny };

    if (phase.doubleBlueprint && activeBlueprint === "A" && !completedA) {
      const aMatch =
        tracedSegments.size === phase.blueprint.length &&
        phase.blueprint.every((s) => tracedSegments.has(s));
      if (aMatch) {
        completedA = true;
        activeBlueprint = "B";
        movesLeft = phase.maxMoves;
        playerPos = { ...phase.startPos };
        const pt = gridToScreen(WALL_GRID, playerPos.x, playerPos.y);
        sectionBursts.push({ x: pt.x, y: pt.y, life: 1.5 });
        updateHUD(true);
        return;
      }
    }

    // Repositioning zone check (Phase 16+)
    const repo = (phase.repositionZones || []).find((z) => z.x === nx && z.y === ny);
    if (repo && !isObstacle(repo.toX, repo.toY)) {
      playerPos = { x: repo.toX, y: repo.toY };
      const destPt = gridToScreen(WALL_GRID, repo.toX, repo.toY);
      sectionBursts.push({ x: destPt.x, y: destPt.y, life: 1.2 });
    }

    if (phase.ordered) {
      if (orderedProgress < phase.blueprint.length && phase.blueprint[orderedProgress] === key) {
        orderedProgress += 1;
        const pt = gridToScreen(WALL_GRID, nx, ny);
        sectionBursts.push({ x: pt.x, y: pt.y, life: 1 });
      }
    } else if (phase.blueprint.includes(key)) {
      const pt = gridToScreen(WALL_GRID, nx, ny);
      sectionBursts.push({ x: pt.x, y: pt.y, life: 1 });
    }

    if (checkWinCondition()) {
      // Exact match: refund all spent moves
      const spent = phase.maxMoves - movesLeft;
      const elapsedSec = ((Date.now() - phaseStartTime) / 1000).toFixed(1);
      movesLeft = phase.maxMoves;
      score += 100 + movesLeft * 10;
      gameState = "won";
      successAnim = 1;
      saveCompletedPhase(phase.id);
      updateHUD(true);
      const isLast = currentPhaseIdx === PHASES.length - 1;
      const completionTitle = isLast ? `Phase ${phase.id} Complete!` : "Connection Complete!";
      const nextPhaseMessage = isLast ? ` Phase ${phase.id + 1} unlocked!` : "";
      showBanner(
        "success",
        completionTitle,
        `Exact match in ${elapsedSec}s! Moves used: ${spent} (${spent} refunded). Score: ${score}.${nextPhaseMessage}`,
        [
          {
            label: "Restart",
            className: "btn-secondary",
            onClick: () => startPhase(currentPhaseIdx),
          },
          {
            label: "Main Menu",
            className: "btn-secondary",
            onClick: showMainMenu,
          },
          {
            label: isLast ? "Final Results" : "Next Phase",
            className: "btn-success",
            onClick: goToNextPhase,
          },
        ]
      );
      return;
    }

    updateHUD(false);

    if (movesLeft === 0) {
      gameState = "lost";
      showBanner(
        "fail",
        "Out of Moves!",
        "The pantograph ran out of movement budget before matching the blueprint.",
        [
          {
            label: "Restart Phase",
            className: "btn-primary",
            onClick: () => startPhase(currentPhaseIdx),
          },
        ]
      );
    }
  }

  // Keyboard controls (Arrow keys)
  window.addEventListener("keydown", (e) => {
    if (gameState !== "playing") return;
    switch (e.key) {
      case "ArrowUp":
        e.preventDefault();
        attemptMove(0, -1);
        break;
      case "ArrowDown":
        e.preventDefault();
        attemptMove(0, 1);
        break;
      case "ArrowLeft":
        e.preventDefault();
        attemptMove(-1, 0);
        break;
      case "ArrowRight":
        e.preventDefault();
        attemptMove(1, 0);
        break;
    }
  });

  // Mouse controls (Click & Drag on either grid)
  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function handlePointerAt(sx, sy) {
    if (gameState !== "playing") return;
    const wallNode = screenToNearestGrid(WALL_GRID, sx, sy, WALL_GRID.cell * 0.46);
    const miniNode = screenToNearestGrid(MINI_GRID, sx, sy, MINI_GRID.cell * 0.46);
    const target = wallNode || miniNode;
    if (!target) return;

    const dx = target.x - playerPos.x;
    const dy = target.y - playerPos.y;
    const isOrth = Math.abs(dx) + Math.abs(dy) === 1;
    const isDiag = currentPhase().allowDiagonal && Math.abs(dx) === 1 && Math.abs(dy) === 1;
    if (isOrth || isDiag) {
      attemptMove(dx, dy);
    }
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    isDragging = true;
    const pt = getCanvasCoords(e);
    handlePointerAt(pt.x, pt.y);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const pt = getCanvasCoords(e);
    handlePointerAt(pt.x, pt.y);
  });

  canvas.addEventListener("pointerup", () => {
    isDragging = false;
  });

  canvas.addEventListener("pointercancel", () => {
    isDragging = false;
  });

  // HUD buttons
  startBtn.addEventListener("click", () => startPhase(currentPhaseIdx));
  restartBtn.addEventListener("click", () => {
    if (gameState === "playing" && tracedSegments.size > 0) {
      showBanner(
        "",
        "Restart Puzzle?",
        "Your current traced progress in this phase will be reset.",
        [
          {
            label: "Confirm Restart",
            className: "btn-primary",
            onClick: () => startPhase(currentPhaseIdx),
          },
          {
            label: "Cancel",
            className: "btn-secondary",
            onClick: hideBanner,
          },
        ]
      );
    } else {
      startPhase(currentPhaseIdx);
    }
  });
  nextPhaseBtn.addEventListener("click", () => {
    if (gameState === "won") {
      goToNextPhase();
    }
  });

  // --- Rendering ---
  function drawBraidedAqueductBackground(t) {
    const bgGrad = ctx.createLinearGradient(0, 0, cssWidth, cssHeight);
    bgGrad.addColorStop(0, "#d8ebe1");
    bgGrad.addColorStop(0.52, "#cfe8df");
    bgGrad.addColorStop(1, "#c5dfd7");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cssWidth, cssHeight);

    // Distant aqueduct arches
    ctx.save();
    ctx.fillStyle = "rgba(246, 250, 239, 0.62)";
    ctx.strokeStyle = "rgba(59, 116, 95, 0.2)";
    ctx.lineWidth = 2;
    const archY = cssHeight * 0.08;
    const archW = Math.max(70, cssWidth * 0.1);
    for (let x = -20; x < cssWidth + archW; x += archW) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + archW, 0);
      ctx.lineTo(x + archW, archY + 55);
      ctx.arc(x + archW / 2, archY + 55, archW / 2 - 12, 0, Math.PI, true);
      ctx.lineTo(x, archY + 55);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();

    // Braided delta water channels
    const channels = [
      { yBase: cssHeight * 0.82, amp: cssHeight * 0.035, freq: 0.008, speed: 0.9, width: 22, alpha: 0.32 },
      { yBase: cssHeight * 0.89, amp: cssHeight * 0.04, freq: 0.007, speed: -0.7, width: 17, alpha: 0.28 },
      { yBase: cssHeight * 0.96, amp: cssHeight * 0.03, freq: 0.009, speed: 1.1, width: 13, alpha: 0.24 },
    ];

    channels.forEach((ch) => {
      ctx.save();
      ctx.beginPath();
      for (let x = 0; x <= cssWidth; x += 20) {
        const y = ch.yBase + Math.sin(x * ch.freq + t * ch.speed) * ch.amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(39, 135, 120, ${ch.alpha})`;
      ctx.lineWidth = ch.width;
      ctx.lineCap = "round";
      ctx.stroke();

      // Inner bright current
      ctx.strokeStyle = `rgba(241, 252, 240, ${ch.alpha * 0.85})`;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    });

  }

  function drawPanel(x, y, w, h, title, subtitle) {
    ctx.save();
    ctx.fillStyle = "rgba(247, 249, 241, 0.94)";
    ctx.strokeStyle = "rgba(63, 117, 97, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#173c3d";
    ctx.font = "bold 16px Trebuchet MS, sans-serif";
    ctx.fillText(title, x + 18, y + 28);

    ctx.fillStyle = "#617e76";
    ctx.font = "12px Trebuchet MS, sans-serif";
    ctx.fillText(subtitle, x + 18, y + 46);
    ctx.restore();
  }

  function drawGrid(grid, nodeRadius) {
    ctx.save();
    // Grid lines
    ctx.strokeStyle = "rgba(73, 118, 99, 0.2)";
    ctx.lineWidth = 1.5;
    for (let gx = 0; gx < GRID_COLS; gx++) {
      const p1 = gridToScreen(grid, gx, 0);
      const p2 = gridToScreen(grid, gx, GRID_ROWS - 1);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      const p1 = gridToScreen(grid, 0, gy);
      const p2 = gridToScreen(grid, GRID_COLS - 1, gy);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    // Grid nodes
    const start = currentPhase().startPos;
    for (let gy = 0; gy < GRID_ROWS; gy++) {
      for (let gx = 0; gx < GRID_COLS; gx++) {
        const pt = gridToScreen(grid, gx, gy);
        if (isObstacle(gx, gy)) {
          // Small canal obstacle
          const r = nodeRadius * 1.9;
          const isNear =
            grid === WALL_GRID &&
            gameState === "playing" &&
            Math.abs(gx - playerPos.x) <= 1 &&
            Math.abs(gy - playerPos.y) <= 1;
          ctx.save();
          if (isNear) {
            ctx.strokeStyle = `rgba(231, 76, 60, ${0.45 + 0.4 * Math.sin(animTime * 6)})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(pt.x - r - 5, pt.y - r - 5, (r + 5) * 2, (r + 5) * 2, 8);
            ctx.stroke();
          }
          ctx.fillStyle = "rgba(21, 95, 117, 0.85)";
          ctx.strokeStyle = isNear ? "#e74c3c" : "#bd9145";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(pt.x - r, pt.y - r, r * 2, r * 2, 6);
          ctx.fill();
          ctx.stroke();
          // Canal water ripple
          ctx.strokeStyle = "rgba(140, 245, 232, 0.7)";
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(pt.x - r * 0.6, pt.y - 2);
          ctx.lineTo(pt.x + r * 0.6, pt.y - 2);
          ctx.moveTo(pt.x - r * 0.4, pt.y + 4);
          ctx.lineTo(pt.x + r * 0.4, pt.y + 4);
          ctx.stroke();
          ctx.restore();
          continue;
        }
        const isStart = gx === start.x && gy === start.y;
        const isGuide = (currentPhase().guidePoints || []).some((p) => p.x === gx && p.y === gy);
        const isAvailable =
          grid === WALL_GRID &&
          gameState === "playing" &&
          Math.abs(gx - playerPos.x) + Math.abs(gy - playerPos.y) === 1;
        if (isAvailable) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, nodeRadius * 2.1, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(56, 214, 196, 0.55)";
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 3]);
          ctx.stroke();
          ctx.restore();
        }
        if (isGuide && !isStart) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, nodeRadius * 1.9, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(231, 189, 76, 0.55)";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }
        const isRepo = (currentPhase().repositionZones || []).some((z) => z.x === gx && z.y === gy);
        if (isRepo) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, nodeRadius * 2.3, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(165, 94, 234, ${0.55 + 0.35 * Math.sin(animTime * 4)})`;
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = isStart ? "#e7bd4c" : isGuide ? "#38d6c4" : "#d6e8df";
        ctx.fill();
        ctx.strokeStyle = isStart ? "#fff6ce" : "rgba(39, 135, 120, 0.42)";
        ctx.lineWidth = isStart ? 2.5 : 1.5;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawMovingMechanisms(grid, nodeRadius) {
    const phase = currentPhase();
    // Moving mechanical platforms
    (phase.movingPlatforms || []).forEach((plat) => {
      const t = (Math.sin((animTime / plat.period) * Math.PI * 2 + plat.phase) + 1) / 2;
      const gx = plat.x1 + (plat.x2 - plat.x1) * t;
      const gy = plat.y1 + (plat.y2 - plat.y1) * t;
      const pt = gridToScreen(grid, gx, gy);
      const r = nodeRadius * 2.1;
      ctx.save();
      ctx.fillStyle = "rgba(189, 145, 69, 0.88)";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(pt.x - r, pt.y - r * 0.75, r * 2, r * 1.5, 6);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Rotating canal gates / floodgates
    (phase.rotatingGates || []).forEach((gate) => {
      const pt = gridToScreen(grid, gate.x, gate.y);
      const sinVal = Math.sin((animTime / gate.period) * Math.PI * 2 + gate.phase);
      const closed = sinVal > 0.25;
      const closingSoon = !closed && sinVal > -0.15;
      const angle = closed ? 0 : Math.PI / 2;
      const r = nodeRadius * 2.2;
      ctx.save();
      if (closingSoon) {
        ctx.strokeStyle = `rgba(241, 196, 15, ${0.5 + 0.4 * Math.sin(animTime * 10)})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, r + 4, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.translate(pt.x, pt.y);
      ctx.rotate(angle);
      ctx.strokeStyle = closed ? "#e74c3c" : closingSoon ? "#f1c40f" : "rgba(56, 214, 196, 0.5)";
      ctx.lineWidth = closed ? 5 : 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.lineTo(r, 0);
      ctx.stroke();
      ctx.restore();
    });

    // One-way canal passage arrows (Phase 17+)
    (phase.oneWayEdges || []).forEach((edge) => {
      const [x1, y1] = edge.from.split(",").map(Number);
      const [x2, y2] = edge.to.split(",").map(Number);
      const p1 = gridToScreen(grid, x1, y1);
      const p2 = gridToScreen(grid, x2, y2);
      const mx = (p1.x + p2.x) / 2;
      const my = (p1.y + p2.y) / 2;
      const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(ang);
      ctx.fillStyle = "#e7bd4c";
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-5, -6);
      ctx.lineTo(-5, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
  }

  function drawSegments(grid, segments, color, width, glow = false) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    if (glow) {
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
    }
    segments.forEach((key) => {
      const { x1, y1, x2, y2 } = parseSegKey(key);
      const p1 = gridToScreen(grid, x1, y1);
      const p2 = gridToScreen(grid, x2, y2);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawPantograph(t) {
    const targetGuide = gridToScreen(MINI_GRID, playerPos.x, playerPos.y);
    const targetStylus = gridToScreen(WALL_GRID, playerPos.x, playerPos.y);

    // Smooth interpolation
    guideVisual.x += (targetGuide.x - guideVisual.x) * 0.22;
    guideVisual.y += (targetGuide.y - guideVisual.y) * 0.22;
    stylusVisual.x += (targetStylus.x - stylusVisual.x) * 0.22;
    stylusVisual.y += (targetStylus.y - stylusVisual.y) * 0.22;

    // Articulated elbow joint(s) between Node 1 and Node 2
    const nodeCount = currentPhase().pantographNodes;
    const midX = (guideVisual.x + stylusVisual.x) / 2;
    const midY = (guideVisual.y + stylusVisual.y) / 2 - 42 + Math.sin(t * 2) * 3;
    const hasThirdNode = nodeCount >= 3;
    const hasFourthNode = nodeCount >= 4;
    const hasFifthNode = nodeCount >= 5;
    const hasSixthNode = nodeCount >= 6;
    const hasSeventhNode = nodeCount >= 7;
    const hasEighthNode = nodeCount >= 8;
    const hasNinthNode = nodeCount >= 9;
    const hasTenthNode = nodeCount >= 10;
    const hasTwelveNodes = nodeCount >= 12;
    const hasFourteenNodes = nodeCount >= 14;
    const hasFifteenNodes = nodeCount >= 15;
    const hasSixteenNodes = nodeCount >= 16;
    const hasEighteenNodes = nodeCount >= 18;
    const hasTwentyNodes = nodeCount >= 20;
    const hasTwentyTwoNodes = nodeCount >= 22;
    const hasTwentyFourNodes = nodeCount >= 24;
    const hasTwentySixNodes = nodeCount >= 26;
    const hasThirtyNodes = nodeCount >= 30;
    const hasThirtyTwoNodes = nodeCount >= 32;
    const hasThirtyFourNodes = nodeCount >= 34;
    const hasThirtySixNodes = nodeCount >= 36;
    const hasFortyNodes = nodeCount >= 40;
    const mid2X = (midX + stylusVisual.x) / 2;
    const mid2Y = (midY + stylusVisual.y) / 2 + 24 + Math.cos(t * 2) * 3;
    const mid3X = (guideVisual.x + midX) / 2;
    const mid3Y = (guideVisual.y + midY) / 2 + 22 + Math.sin(t * 2.2) * 3;
    const mid4X = (mid3X + mid2X) / 2;
    const mid4Y = (mid3Y + mid2Y) / 2 + 18 + Math.cos(t * 2.4) * 3;
    const mid5X = (midX + mid4X) / 2;
    const mid5Y = (midY + mid4Y) / 2 - 12 + Math.sin(t * 2.6) * 3;
    const mid6X = (mid5X + stylusVisual.x) / 2;
    const mid6Y = (mid5Y + stylusVisual.y) / 2 - 14 + Math.cos(t * 2.8) * 3;
    const mid7X = (guideVisual.x + mid3X) / 2;
    const mid7Y = (guideVisual.y + mid3Y) / 2 - 16 + Math.sin(t * 3.0) * 3;
    const mid8X = (mid4X + stylusVisual.x) / 2;
    const mid8Y = (mid4Y + stylusVisual.y) / 2 + 16 + Math.cos(t * 3.2) * 3;

    ctx.save();
    // Mechanical brass arms
    ctx.strokeStyle = "#bd9145";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(guideVisual.x, guideVisual.y);
    ctx.lineTo(midX, midY);
    ctx.lineTo(stylusVisual.x, stylusVisual.y);
    ctx.stroke();

    // Inner aqua hydraulic conduit
    ctx.strokeStyle = "rgba(39, 135, 120, 0.78)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Elbow pivot
    ctx.beginPath();
    ctx.arc(midX, midY, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#f6f7ef";
    ctx.fill();
    ctx.strokeStyle = "#e7bd4c";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Node 1: Guide Node (left)
    ctx.beginPath();
    ctx.arc(guideVisual.x, guideVisual.y, 10, 0, Math.PI * 2);
    ctx.fillStyle = "#177d77";
    ctx.fill();
    ctx.strokeStyle = "#f8fbf2";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Node 3 (Phase 2+): Articulated Relay Node in the middle
    if (hasThirdNode) {
      ctx.beginPath();
      ctx.arc(midX, midY, 11, 0, Math.PI * 2);
      ctx.fillStyle = "#e7bd4c";
      ctx.shadowColor = "#e7bd4c";
      ctx.shadowBlur = 10;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Node 4 (Phase 3+): Secondary Interconnected Relay Node
    if (hasFourthNode) {
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(mid2X, mid2Y);
      ctx.lineTo(stylusVisual.x, stylusVisual.y);
      ctx.strokeStyle = "rgba(189, 145, 69, 0.85)";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(mid2X, mid2Y, 10, 0, Math.PI * 2);
      ctx.fillStyle = "#38d6c4";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Node 5 (Phase 4+): Left-Side Stabilizer Relay Node
    if (hasFifthNode) {
      ctx.beginPath();
      ctx.moveTo(guideVisual.x, guideVisual.y);
      ctx.lineTo(mid3X, mid3Y);
      ctx.lineTo(midX, midY);
      ctx.strokeStyle = "rgba(189, 145, 69, 0.85)";
      ctx.lineWidth = 4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(mid3X, mid3Y, 10, 0, Math.PI * 2);
      ctx.fillStyle = "#e86d4d";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Node 6 (Phase 5+): Lower Cross-Bridge Stabilizer Node
    if (hasSixthNode) {
      ctx.beginPath();
      ctx.moveTo(mid3X, mid3Y);
      ctx.lineTo(mid4X, mid4Y);
      ctx.lineTo(mid2X, mid2Y);
      ctx.strokeStyle = "rgba(43, 127, 255, 0.75)";
      ctx.lineWidth = 3.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(mid4X, mid4Y, 9, 0, Math.PI * 2);
      ctx.fillStyle = "#2b7fff";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Node 7 (Phase 6+): Central Harmonic Coupler Node
    if (hasSeventhNode) {
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(mid5X, mid5Y);
      ctx.lineTo(mid4X, mid4Y);
      ctx.strokeStyle = "rgba(46, 204, 113, 0.75)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(mid5X, mid5Y, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = "#2ecc71";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Node 8 (Phase 7+): Precision Stylus Stabilizer Node
    if (hasEighthNode) {
      ctx.beginPath();
      ctx.moveTo(mid5X, mid5Y);
      ctx.lineTo(mid6X, mid6Y);
      ctx.lineTo(stylusVisual.x, stylusVisual.y);
      ctx.strokeStyle = "rgba(231, 189, 76, 0.8)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(mid6X, mid6Y, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#e7bd4c";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Node 9 (Phase 9+): Input Precision Counterweight Node
    if (hasNinthNode) {
      ctx.beginPath();
      ctx.moveTo(guideVisual.x, guideVisual.y);
      ctx.lineTo(mid7X, mid7Y);
      ctx.lineTo(mid3X, mid3Y);
      ctx.strokeStyle = "rgba(43, 127, 255, 0.8)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(mid7X, mid7Y, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#2b7fff";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Node 10 (Phase 10+): Floodgate Harmonic Anchor Node
    if (hasTenthNode) {
      ctx.beginPath();
      ctx.moveTo(mid4X, mid4Y);
      ctx.lineTo(mid8X, mid8Y);
      ctx.lineTo(stylusVisual.x, stylusVisual.y);
      ctx.strokeStyle = "rgba(46, 204, 113, 0.8)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(mid8X, mid8Y, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#2ecc71";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Nodes 11 & 12 (Phase 11+): Dual Precision Truss Nodes
    if (hasTwelveNodes) {
      const n11X = (guideVisual.x + mid7X) / 2;
      const n11Y = (guideVisual.y + mid7Y) / 2 + 18 + Math.sin(t * 3.4) * 2;
      const n12X = (mid6X + mid8X) / 2;
      const n12Y = (mid6Y + mid8Y) / 2;
      ctx.beginPath();
      ctx.moveTo(guideVisual.x, guideVisual.y);
      ctx.lineTo(n11X, n11Y);
      ctx.lineTo(mid7X, mid7Y);
      ctx.moveTo(mid6X, mid6Y);
      ctx.lineTo(n12X, n12Y);
      ctx.lineTo(mid8X, mid8Y);
      ctx.strokeStyle = "rgba(43, 127, 255, 0.7)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      [
        [n11X, n11Y],
        [n12X, n12Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = "#2b7fff";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 13 & 14 (Phase 12+): Braided Harmonic Cross-Nodes
    if (hasFourteenNodes) {
      const n13X = (midX + mid2X) / 2;
      const n13Y = (midY + mid2Y) / 2 - 20 + Math.cos(t * 3.6) * 2;
      const n14X = (mid3X + mid5X) / 2;
      const n14Y = (mid3Y + mid5Y) / 2 + 20 + Math.sin(t * 3.8) * 2;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(n13X, n13Y);
      ctx.lineTo(mid2X, mid2Y);
      ctx.moveTo(mid3X, mid3Y);
      ctx.lineTo(n14X, n14Y);
      ctx.lineTo(mid5X, mid5Y);
      ctx.strokeStyle = "rgba(46, 204, 113, 0.7)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      [
        [n13X, n13Y],
        [n14X, n14Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 7, 0, Math.PI * 2);
        ctx.fillStyle = "#2ecc71";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Node 15 (Phase 13+): Master Silted-Lock Bypass Node
    if (hasFifteenNodes) {
      const n15X = (midX + mid4X) / 2;
      const n15Y = (midY + mid4Y) / 2 + 26 + Math.sin(t * 4.0) * 2;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(n15X, n15Y);
      ctx.lineTo(stylusVisual.x, stylusVisual.y);
      ctx.strokeStyle = "rgba(232, 109, 77, 0.75)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(n15X, n15Y, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#e86d4d";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Node 16 (Phase 14+): Symmetrical Precision Apex Node
    if (hasSixteenNodes) {
      const n16X = (midX + guideVisual.x) / 2;
      const n16Y = (midY + guideVisual.y) / 2 - 26 + Math.cos(t * 4.2) * 2;
      ctx.beginPath();
      ctx.moveTo(guideVisual.x, guideVisual.y);
      ctx.lineTo(n16X, n16Y);
      ctx.lineTo(midX, midY);
      ctx.strokeStyle = "rgba(46, 204, 113, 0.8)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(n16X, n16Y, 7, 0, Math.PI * 2);
      ctx.fillStyle = "#2ecc71";
      ctx.strokeStyle = "#fff8ed";
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }

    // Nodes 17 & 18 (Phase 15+): Dual Stage-3 Master Coupler Nodes
    if (hasEighteenNodes) {
      const n17X = (mid2X + mid6X) / 2;
      const n17Y = (mid2Y + mid6Y) / 2 + 16 + Math.sin(t * 4.4) * 2;
      const n18X = (mid7X + mid5X) / 2;
      const n18Y = (mid7Y + mid5Y) / 2 - 16 + Math.cos(t * 4.6) * 2;
      ctx.beginPath();
      ctx.moveTo(mid2X, mid2Y);
      ctx.lineTo(n17X, n17Y);
      ctx.lineTo(mid6X, mid6Y);
      ctx.moveTo(mid7X, mid7Y);
      ctx.lineTo(n18X, n18Y);
      ctx.lineTo(mid5X, mid5Y);
      ctx.strokeStyle = "rgba(231, 189, 76, 0.75)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      [
        [n17X, n17Y],
        [n18X, n18Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = "#e7bd4c";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 19 & 20 (Phase 16+): Rapid Repositioning Warp Couplers
    if (hasTwentyNodes) {
      const n19X = (guideVisual.x + mid4X) / 2;
      const n19Y = (guideVisual.y + mid4Y) / 2 - 22 + Math.sin(t * 4.8) * 2;
      const n20X = (mid4X + stylusVisual.x) / 2;
      const n20Y = (mid4Y + stylusVisual.y) / 2 - 22 + Math.cos(t * 5.0) * 2;
      ctx.beginPath();
      ctx.moveTo(guideVisual.x, guideVisual.y);
      ctx.lineTo(n19X, n19Y);
      ctx.lineTo(mid4X, mid4Y);
      ctx.lineTo(n20X, n20Y);
      ctx.lineTo(stylusVisual.x, stylusVisual.y);
      ctx.strokeStyle = "rgba(165, 94, 234, 0.75)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      [
        [n19X, n19Y],
        [n20X, n20Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = "#a55eea";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 21 & 22 (Phase 17+): Restricted-Flow Lock Couplers
    if (hasTwentyTwoNodes) {
      const n21X = (mid7X + mid6X) / 2;
      const n21Y = (mid7Y + mid6Y) / 2 - 20 + Math.sin(t * 5.2) * 2;
      const n22X = (mid8X + mid3X) / 2;
      const n22Y = (mid8Y + mid3Y) / 2 + 20 + Math.cos(t * 5.4) * 2;
      ctx.beginPath();
      ctx.moveTo(mid7X, mid7Y);
      ctx.lineTo(n21X, n21Y);
      ctx.lineTo(mid6X, mid6Y);
      ctx.moveTo(mid8X, mid8Y);
      ctx.lineTo(n22X, n22Y);
      ctx.lineTo(mid3X, mid3Y);
      ctx.strokeStyle = "rgba(231, 76, 60, 0.7)";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      [
        [n21X, n21Y],
        [n22X, n22Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#e74c3c";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 23 & 24 (Phase 18+): Master Floodgate Synchronizer Nodes
    if (hasTwentyFourNodes) {
      const n23X = (n19X + midX) / 2;
      const n23Y = (n19Y + midY) / 2 - 14 + Math.sin(t * 5.6) * 2;
      const n24X = (n20X + stylusVisual.x) / 2;
      const n24Y = (n20Y + stylusVisual.y) / 2 + 14 + Math.cos(t * 5.8) * 2;
      ctx.beginPath();
      ctx.moveTo(n19X, n19Y);
      ctx.lineTo(n23X, n23Y);
      ctx.lineTo(midX, midY);
      ctx.moveTo(n20X, n20Y);
      ctx.lineTo(n24X, n24Y);
      ctx.lineTo(stylusVisual.x, stylusVisual.y);
      ctx.strokeStyle = "rgba(56, 214, 196, 0.75)";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      [
        [n23X, n23Y],
        [n24X, n24Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#38d6c4";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 25 & 26 (Phase 19+): Double-Blueprint Dual Coupler Nodes
    if (hasTwentySixNodes) {
      const n25X = (guideVisual.x + mid7X) / 2;
      const n25Y = (guideVisual.y + mid7Y) / 2 - 20 + Math.sin(t * 6.0) * 2;
      const n26X = (mid6X + stylusVisual.x) / 2;
      const n26Y = (mid6Y + stylusVisual.y) / 2 + 20 + Math.cos(t * 6.2) * 2;
      ctx.beginPath();
      ctx.moveTo(guideVisual.x, guideVisual.y);
      ctx.lineTo(n25X, n25Y);
      ctx.lineTo(mid7X, mid7Y);
      ctx.moveTo(mid6X, mid6Y);
      ctx.lineTo(n26X, n26Y);
      ctx.lineTo(stylusVisual.x, stylusVisual.y);
      ctx.strokeStyle = "rgba(165, 94, 234, 0.8)";
      ctx.lineWidth = 2.2;
      ctx.stroke();

      [
        [n25X, n25Y],
        [n26X, n26Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#a55eea";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 2;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 27–30 (Phase 20+): Expert Stage-4 Quad Coupler Nodes
    if (hasThirtyNodes) {
      const quadNodes = [
        [(n23X + n25X) / 2, (n23Y + n25Y) / 2 - 14 + Math.sin(t * 6.4) * 2],
        [(n24X + n26X) / 2, (n24Y + n26Y) / 2 + 14 + Math.cos(t * 6.6) * 2],
        [(mid3X + mid5X) / 2, (mid3Y + mid5Y) / 2 - 16 + Math.sin(t * 6.8) * 2],
        [(mid2X + mid6X) / 2, (mid2Y + mid6Y) / 2 + 16 + Math.cos(t * 7.0) * 2],
      ];
      ctx.beginPath();
      ctx.moveTo(n23X, n23Y);
      ctx.lineTo(quadNodes[0][0], quadNodes[0][1]);
      ctx.lineTo(n25X, n25Y);
      ctx.moveTo(n24X, n24Y);
      ctx.lineTo(quadNodes[1][0], quadNodes[1][1]);
      ctx.lineTo(n26X, n26Y);
      ctx.strokeStyle = "rgba(231, 189, 76, 0.8)";
      ctx.lineWidth = 2;
      ctx.stroke();

      quadNodes.forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = "#e7bd4c";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 1.8;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 31 & 32 (Phase 22+): Hydra-Network Dual Crown Nodes
    if (hasThirtyTwoNodes) {
      const n31X = (guideVisual.x + stylusVisual.x) / 2;
      const n31Y = midY - 24 + Math.sin(t * 7.2) * 2;
      const n32X = (guideVisual.x + stylusVisual.x) / 2;
      const n32Y = mid4Y + 24 + Math.cos(t * 7.4) * 2;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(n31X, n31Y);
      ctx.moveTo(mid4X, mid4Y);
      ctx.lineTo(n32X, n32Y);
      ctx.strokeStyle = "rgba(56, 214, 196, 0.8)";
      ctx.lineWidth = 2;
      ctx.stroke();

      [
        [n31X, n31Y],
        [n32X, n32Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = "#38d6c4";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 1.8;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 33 & 34 (Phase 23+): Final-Precision Micro-Alignment Nodes
    if (hasThirtyFourNodes) {
      const n33X = (guideVisual.x + mid7X) / 2;
      const n33Y = (guideVisual.y + mid7Y) / 2 + 16 + Math.sin(t * 7.6) * 1.5;
      const n34X = (mid6X + stylusVisual.x) / 2;
      const n34Y = (mid6Y + stylusVisual.y) / 2 - 16 + Math.cos(t * 7.8) * 1.5;
      ctx.beginPath();
      ctx.moveTo(guideVisual.x, guideVisual.y);
      ctx.lineTo(n33X, n33Y);
      ctx.moveTo(stylusVisual.x, stylusVisual.y);
      ctx.lineTo(n34X, n34Y);
      ctx.strokeStyle = "rgba(46, 204, 113, 0.85)";
      ctx.lineWidth = 2;
      ctx.stroke();

      [
        [n33X, n33Y],
        [n34X, n34Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#2ecc71";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 1.8;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 35 & 36 (Phase 24+): Ultimate-Floodgate Dual Anchor Nodes
    if (hasThirtySixNodes) {
      const n35X = (n23X + n33X) / 2;
      const n35Y = (n23Y + n33Y) / 2 - 14 + Math.sin(t * 8.0) * 1.5;
      const n36X = (n24X + n34X) / 2;
      const n36Y = (n24Y + n34Y) / 2 + 14 + Math.cos(t * 8.2) * 1.5;
      ctx.beginPath();
      ctx.moveTo(n23X, n23Y);
      ctx.lineTo(n35X, n35Y);
      ctx.lineTo(n33X, n33Y);
      ctx.moveTo(n24X, n24Y);
      ctx.lineTo(n36X, n36Y);
      ctx.lineTo(n34X, n34Y);
      ctx.strokeStyle = "rgba(231, 189, 76, 0.85)";
      ctx.lineWidth = 2;
      ctx.stroke();

      [
        [n35X, n35Y],
        [n36X, n36Y],
      ].forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#e7bd4c";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 1.8;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Nodes 37–40 (Phase 25): Hydra Master Crown Quad Nodes
    if (hasFortyNodes) {
      const crownNodes = [
        [(guideVisual.x + n35X) / 2, (guideVisual.y + n35Y) / 2 - 12 + Math.sin(t * 8.4) * 1.5],
        [(n36X + stylusVisual.x) / 2, (n36Y + stylusVisual.y) / 2 + 12 + Math.cos(t * 8.6) * 1.5],
        [(n25X + n35X) / 2, (n25Y + n35Y) / 2 - 14 + Math.sin(t * 8.8) * 1.5],
        [(n26X + n36X) / 2, (n26Y + n36Y) / 2 + 14 + Math.cos(t * 9.0) * 1.5],
      ];
      ctx.beginPath();
      ctx.moveTo(guideVisual.x, guideVisual.y);
      ctx.lineTo(crownNodes[0][0], crownNodes[0][1]);
      ctx.lineTo(n35X, n35Y);
      ctx.moveTo(n36X, n36Y);
      ctx.lineTo(crownNodes[1][0], crownNodes[1][1]);
      ctx.lineTo(stylusVisual.x, stylusVisual.y);
      ctx.strokeStyle = "rgba(46, 204, 113, 0.85)";
      ctx.lineWidth = 2;
      ctx.stroke();

      crownNodes.forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#2ecc71";
        ctx.strokeStyle = "#fff8ed";
        ctx.lineWidth = 1.8;
        ctx.fill();
        ctx.stroke();
      });
    }

    // Node 2: Tracing Stylus Node (right)
    ctx.beginPath();
    ctx.arc(stylusVisual.x, stylusVisual.y, 14, 0, Math.PI * 2);
    ctx.fillStyle = gameState === "won" ? "#258656" : "#e86d4d";
    ctx.shadowColor = gameState === "won" ? "#258656" : "#e86d4d";
    ctx.shadowBlur = 14;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#fff8ed";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();
  }

  function render() {
    animTime = getAnimationTime();
    const phase = currentPhase();
    drawBraidedAqueductBackground(animTime);

    // Left: Miniature Blueprint Panel
    drawPanel(MINI_PANEL.x, MINI_PANEL.y, MINI_PANEL.w, MINI_PANEL.h, "Miniature Blueprint", phase.targetDesc);
    drawGrid(MINI_GRID, Math.max(3, MINI_GRID.cell * 0.09));
    if (phase.doubleBlueprint) {
      drawSegments(MINI_GRID, phase.blueprint, completedA ? "#258656" : "#e86d4d", Math.max(3, MINI_GRID.cell * 0.085), true);
      drawSegments(MINI_GRID, phase.blueprintB, activeBlueprint === "B" ? "#a55eea" : "rgba(165, 94, 234, 0.35)", Math.max(3, MINI_GRID.cell * 0.085), true);
    } else if (phase.hiddenMode) {
      const revealed = orderedProgress >= phase.hiddenStartIdx;
      drawSegments(MINI_GRID, phase.blueprint.slice(0, phase.hiddenStartIdx), "#e86d4d", Math.max(3, MINI_GRID.cell * 0.09), true);
      drawSegments(
        MINI_GRID,
        phase.blueprint.slice(phase.hiddenStartIdx),
        revealed ? "#38d6c4" : "rgba(155, 184, 199, 0.16)",
        Math.max(3, MINI_GRID.cell * 0.09),
        revealed
      );
    } else {
      drawSegments(MINI_GRID, phase.blueprint, "#e86d4d", Math.max(3, MINI_GRID.cell * 0.09), true);
    }

    // Right: Large Tracing Wall Panel
    drawPanel(
      WALL_PANEL.x,
      WALL_PANEL.y,
      WALL_PANEL.w,
      WALL_PANEL.h,
      phase.doubleBlueprint ? `Tracing Wall — Blueprint ${activeBlueprint}` : "Tracing Wall",
      "Trace with arrow keys or click / drag"
    );
    drawGrid(WALL_GRID, Math.max(4, WALL_GRID.cell * 0.075));
    if (phase.preview && gameState === "playing") {
      const previewBp = phase.doubleBlueprint && activeBlueprint === "B" ? phase.blueprintB : phase.blueprint;
      drawSegments(WALL_GRID, previewBp, "rgba(43, 127, 255, 0.18)", Math.max(3, WALL_GRID.cell * 0.06), false);
    }
    drawMovingMechanisms(WALL_GRID, Math.max(4, WALL_GRID.cell * 0.075));

    // Visual indicators for correct (blue in Phase 5+, green in Phase 14) vs incorrect (red)
    const activeBp = phase.doubleBlueprint && activeBlueprint === "B" ? phase.blueprintB : phase.blueprint;
    const activeTraced = phase.doubleBlueprint && activeBlueprint === "B" ? tracedSegmentsB : tracedSegments;
    const bpSet = new Set(activeBp);
    const segWidth = Math.max(4, WALL_GRID.cell * 0.09);
    const correctColor = phase.precisionMode ? "#2ecc71" : phase.id >= 5 ? "#2b7fff" : "#177d77";
    if (phase.doubleBlueprint && completedA) {
      drawSegments(WALL_GRID, tracedSegments, "rgba(37, 134, 86, 0.45)", segWidth * 0.8, false);
    }
    activeTraced.forEach((key) => {
      const isCorrect = bpSet.has(key);
      const color = gameState === "won" ? "#258656" : isCorrect ? correctColor : "#d94343";
      drawSegments(WALL_GRID, [key], color, segWidth, true);
    });

    // Small celebration bursts when individual sections are completed
    for (let i = sectionBursts.length - 1; i >= 0; i--) {
      const b = sectionBursts[i];
      b.life -= 0.04;
      if (b.life <= 0) {
        sectionBursts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.strokeStyle = `rgba(43, 127, 255, ${b.life})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(b.x, b.y, (1 - b.life) * 34 + 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Success animation: expanding celebratory rings on the tracing wall
    if (gameState === "won" && successAnim > 0) {
      successAnim += 0.03;
      const ringRadius = ((successAnim * 45) % 140) + 18;
      const alpha = Math.max(0, 1 - ringRadius / 160);
      ctx.save();
      ctx.strokeStyle = `rgba(46, 204, 113, ${alpha})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(stylusVisual.x, stylusVisual.y, ringRadius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Pantograph mechanism connecting the nodes
    drawPantograph(animTime);

    requestAnimationFrame(render);
  }

  // Initial state: show Start banner
  resizeCanvas();
  const canvasObserver = new ResizeObserver(resizeCanvas);
  canvasObserver.observe(canvas);
  window.addEventListener("resize", resizeCanvas);
  updateHUD(false);
  showBanner(
    "",
    "Phase 1: First Connection",
    "Use Arrow Keys or Mouse to guide the pantograph and trace the straight-line blueprint onto the large wall.",
    [
      {
        label: "Start Phase 1",
        className: "btn-primary",
        onClick: () => startPhase(0),
      },
    ]
  );

  requestAnimationFrame(render);
})();
