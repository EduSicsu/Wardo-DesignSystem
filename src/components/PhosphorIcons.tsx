// Wardo's icon exports, drawn with Phosphor (https://phosphoricons.com).
// Each export keeps the name of the Figma master it maps to (coverage/phosphor-icons.json)
// and renders the closest Phosphor glyph. Props are Phosphor's: size, color, weight, mirrored.
// Generated from coverage/phosphor-icons.json by scripts/icons/build-icons.mjs; do not edit by hand.
import { forwardRef } from 'react';
import type { Icon as PhosphorIcon, IconProps } from '@phosphor-icons/react';
import {
  AirplaneTilt as PhAirplaneTilt,
  ApproximateEquals as PhApproximateEquals,
  ArrowLeft as PhArrowLeft,
  ArrowRight as PhArrowRight,
  ArrowUpRight as PhArrowUpRight,
  ArrowsClockwise as PhArrowsClockwise,
  ArrowsInLineVertical as PhArrowsInLineVertical,
  ArrowsOutLineVertical as PhArrowsOutLineVertical,
  Balloon as PhBalloon,
  BatteryPlus as PhBatteryPlus,
  BezierCurve as PhBezierCurve,
  Bird as PhBird,
  Boat as PhBoat,
  Book as PhBook,
  BoundingBox as PhBoundingBox,
  Broom as PhBroom,
  Calendar as PhCalendar,
  CastleTurret as PhCastleTurret,
  ChargingStation as PhChargingStation,
  Check as PhCheck,
  Circle as PhCircle,
  CircleDashed as PhCircleDashed,
  CirclesThree as PhCirclesThree,
  Clipboard as PhClipboard,
  Clock as PhClock,
  ClockCountdown as PhClockCountdown,
  ClosedCaptioning as PhClosedCaptioning,
  CloudArrowUp as PhCloudArrowUp,
  CloudCheck as PhCloudCheck,
  CloudWarning as PhCloudWarning,
  Columns as PhColumns,
  Crown as PhCrown,
  CrownCross as PhCrownCross,
  CrownSimple as PhCrownSimple,
  CurrencyCircleDollar as PhCurrencyCircleDollar,
  CurrencyGbp as PhCurrencyGbp,
  Cursor as PhCursor,
  Database as PhDatabase,
  Detective as PhDetective,
  Door as PhDoor,
  Drone as PhDrone,
  Drop as PhDrop,
  DropSlash as PhDropSlash,
  ExcludeSquare as PhExcludeSquare,
  File as PhFile,
  FileAudio as PhFileAudio,
  FileCode as PhFileCode,
  FileMagnifyingGlass as PhFileMagnifyingGlass,
  FileMinus as PhFileMinus,
  FilePlus as PhFilePlus,
  FileText as PhFileText,
  FileVideo as PhFileVideo,
  FileX as PhFileX,
  Fire as PhFire,
  Fish as PhFish,
  Flower as PhFlower,
  Funnel as PhFunnel,
  FunnelX as PhFunnelX,
  GameController as PhGameController,
  GenderFemale as PhGenderFemale,
  GenderIntersex as PhGenderIntersex,
  GenderMale as PhGenderMale,
  GenderNonbinary as PhGenderNonbinary,
  GenderTransgender as PhGenderTransgender,
  GitBranch as PhGitBranch,
  GlobeX as PhGlobeX,
  GraphicsCard as PhGraphicsCard,
  GridFour as PhGridFour,
  Hamburger as PhHamburger,
  HandDeposit as PhHandDeposit,
  HandFist as PhHandFist,
  HandSoap as PhHandSoap,
  HandWithdraw as PhHandWithdraw,
  Handbag as PhHandbag,
  Heart as PhHeart,
  HeartBreak as PhHeartBreak,
  Heartbeat as PhHeartbeat,
  Hexagon as PhHexagon,
  HighDefinition as PhHighDefinition,
  Horse as PhHorse,
  House as PhHouse,
  IdentificationBadge as PhIdentificationBadge,
  IntersectSquare as PhIntersectSquare,
  Key as PhKey,
  Ladder as PhLadder,
  Lamp as PhLamp,
  Laptop as PhLaptop,
  ListPlus as PhListPlus,
  Lock as PhLock,
  MagnifyingGlass as PhMagnifyingGlass,
  MapPin as PhMapPin,
  MapPinPlus as PhMapPinPlus,
  MapTrifold as PhMapTrifold,
  Money as PhMoney,
  Monitor as PhMonitor,
  Motorcycle as PhMotorcycle,
  Pause as PhPause,
  PawPrint as PhPawPrint,
  Prohibit as PhProhibit,
  Receipt as PhReceipt,
  Rectangle as PhRectangle,
  RectangleDashed as PhRectangleDashed,
  Resize as PhResize,
  Ruler as PhRuler,
  Scales as PhScales,
  Scooter as PhScooter,
  Shield as PhShield,
  Shrimp as PhShrimp,
  SidebarSimple as PhSidebarSimple,
  SimCard as PhSimCard,
  SolarPanel as PhSolarPanel,
  Spiral as PhSpiral,
  Square as PhSquare,
  StackPlus as PhStackPlus,
  Star as PhStar,
  Stop as PhStop,
  SubtractSquare as PhSubtractSquare,
  TextIndent as PhTextIndent,
  Textbox as PhTextbox,
  Toilet as PhToilet,
  Toolbox as PhToolbox,
  Trash as PhTrash,
  TriangleDashed as PhTriangleDashed,
  Truck as PhTruck,
  UniteSquare as PhUniteSquare,
  User as PhUser,
  Van as PhVan,
  VinylRecord as PhVinylRecord,
  VirtualReality as PhVirtualReality,
  WaveSine as PhWaveSine,
  Waves as PhWaves,
  WifiHigh as PhWifiHigh,
  Wind as PhWind,
  Wine as PhWine,
} from '@phosphor-icons/react';

export type WardoIconProps = IconProps;

/** Wardo icons default to a 24-point box, like the Figma masters. */
function wardoIcon(Glyph: PhosphorIcon, displayName: string) {
  const WardoIcon = forwardRef<SVGSVGElement, IconProps>((props, ref) => <Glyph ref={ref} size={24} {...props} />);
  WardoIcon.displayName = displayName;
  return WardoIcon;
}

export const BadgeTurkishLira = wardoIcon(PhCurrencyCircleDollar, 'BadgeTurkishLira');
export const Balloon = wardoIcon(PhBalloon, 'Balloon');
export const BanknoteArrowDown = wardoIcon(PhHandWithdraw, 'BanknoteArrowDown');
export const BanknoteArrowUp = wardoIcon(PhHandDeposit, 'BanknoteArrowUp');
export const BanknoteX = wardoIcon(PhMoney, 'BanknoteX');
export const Barrel = wardoIcon(PhDatabase, 'Barrel');
export const BatteryPlus = wardoIcon(PhBatteryPlus, 'BatteryPlus');
export const Birdhouse = wardoIcon(PhBird, 'Birdhouse');
export const BookAlert = wardoIcon(PhBook, 'BookAlert');
export const BookSearch = wardoIcon(PhMagnifyingGlass, 'BookSearch');
export const BottleWine = wardoIcon(PhWine, 'BottleWine');
export const BowArrow = wardoIcon(PhArrowUpRight, 'BowArrow');
export const BrickWallFire = wardoIcon(PhFire, 'BrickWallFire');
export const BrickWallShield = wardoIcon(PhShield, 'BrickWallShield');
export const BrushCleaning = wardoIcon(PhBroom, 'BrushCleaning');
export const Bubbles = wardoIcon(PhDrop, 'Bubbles');
export const CalendarSync = wardoIcon(PhArrowsClockwise, 'CalendarSync');
export const Calendars = wardoIcon(PhCalendar, 'Calendars');
export const CannabisOff = wardoIcon(PhProhibit, 'CannabisOff');
export const CardSim = wardoIcon(PhSimCard, 'CardSim');
export const CheckLine = wardoIcon(PhCheck, 'CheckLine');
export const ChessBishop = wardoIcon(PhCrownSimple, 'ChessBishop');
export const ChessKing = wardoIcon(PhCrown, 'ChessKing');
export const ChessKnight = wardoIcon(PhHorse, 'ChessKnight');
export const ChessPawn = wardoIcon(PhUser, 'ChessPawn');
export const ChessQueen = wardoIcon(PhCrownCross, 'ChessQueen');
export const ChessRook = wardoIcon(PhCastleTurret, 'ChessRook');
export const CirclePile = wardoIcon(PhCirclesThree, 'CirclePile');
export const CirclePoundSterling = wardoIcon(PhCurrencyGbp, 'CirclePoundSterling');
export const CircleSmall = wardoIcon(PhCircle, 'CircleSmall');
export const CircleStar = wardoIcon(PhStar, 'CircleStar');
export const ClipboardClock = wardoIcon(PhClipboard, 'ClipboardClock');
export const ClockCheck = wardoIcon(PhClock, 'ClockCheck');
export const ClockFading = wardoIcon(PhClockCountdown, 'ClockFading');
export const ClockPlus = wardoIcon(PhClock, 'ClockPlus');
export const ClosedCaption = wardoIcon(PhClosedCaptioning, 'ClosedCaption');
export const CloudAlert = wardoIcon(PhCloudWarning, 'CloudAlert');
export const CloudBackup = wardoIcon(PhCloudArrowUp, 'CloudBackup');
export const CloudCheck = wardoIcon(PhCloudCheck, 'CloudCheck');
export const CloudSync = wardoIcon(PhArrowsClockwise, 'CloudSync');
export const Columns3Cog = wardoIcon(PhColumns, 'Columns3Cog');
export const DecimalsArrowLeft = wardoIcon(PhArrowLeft, 'DecimalsArrowLeft');
export const DecimalsArrowRight = wardoIcon(PhArrowRight, 'DecimalsArrowRight');
export const DoorClosedLocked = wardoIcon(PhDoor, 'DoorClosedLocked');
export const Drone = wardoIcon(PhDrone, 'Drone');
export const DropletOff = wardoIcon(PhDropSlash, 'DropletOff');
export const EqualApproximately = wardoIcon(PhApproximateEquals, 'EqualApproximately');
export const EvCharger = wardoIcon(PhChargingStation, 'EvCharger');
export const FileBracesCorner = wardoIcon(PhFileCode, 'FileBracesCorner');
export const FileCheckCorner = wardoIcon(PhFile, 'FileCheckCorner');
export const FileCodeCorner = wardoIcon(PhFileCode, 'FileCodeCorner');
export const FileHeadphone = wardoIcon(PhFileAudio, 'FileHeadphone');
export const FileMinusCorner = wardoIcon(PhFileMinus, 'FileMinusCorner');
export const FilePlay = wardoIcon(PhFileVideo, 'FilePlay');
export const FilePlusCorner = wardoIcon(PhFilePlus, 'FilePlusCorner');
export const FileSearchCorner = wardoIcon(PhFileMagnifyingGlass, 'FileSearchCorner');
export const FileTypeCorner = wardoIcon(PhFileText, 'FileTypeCorner');
export const FileVideoCamera = wardoIcon(PhFileVideo, 'FileVideoCamera');
export const FileXCorner = wardoIcon(PhFileX, 'FileXCorner');
export const FishingHook = wardoIcon(PhFish, 'FishingHook');
export const Form = wardoIcon(PhTextbox, 'Form');
export const Funnel = wardoIcon(PhFunnel, 'Funnel');
export const FunnelPlus = wardoIcon(PhFunnel, 'FunnelPlus');
export const FunnelX = wardoIcon(PhFunnelX, 'FunnelX');
export const GamepadDirectional = wardoIcon(PhGameController, 'GamepadDirectional');
export const GeorgianLari = wardoIcon(PhCurrencyCircleDollar, 'GeorgianLari');
export const GitBranchMinus = wardoIcon(PhGitBranch, 'GitBranchMinus');
export const GlobeX = wardoIcon(PhGlobeX, 'GlobeX');
export const Gpu = wardoIcon(PhGraphicsCard, 'Gpu');
export const Grid3x2 = wardoIcon(PhGridFour, 'Grid3x2');
export const Hamburger = wardoIcon(PhHamburger, 'Hamburger');
export const HandFist = wardoIcon(PhHandFist, 'HandFist');
export const Handbag = wardoIcon(PhHandbag, 'Handbag');
export const HatGlasses = wardoIcon(PhDetective, 'HatGlasses');
export const Hd = wardoIcon(PhHighDefinition, 'Hd');
export const HeartMinus = wardoIcon(PhHeartBreak, 'HeartMinus');
export const HeartPlus = wardoIcon(PhHeart, 'HeartPlus');
export const Helicopter = wardoIcon(PhAirplaneTilt, 'Helicopter');
export const HouseHeart = wardoIcon(PhHouse, 'HouseHeart');
export const HouseWifi = wardoIcon(PhHouse, 'HouseWifi');
export const IdCardLanyard = wardoIcon(PhIdentificationBadge, 'IdCardLanyard');
export const ImageUpscale = wardoIcon(PhResize, 'ImageUpscale');
export const Kayak = wardoIcon(PhBoat, 'Kayak');
export const LaptopMinimalCheck = wardoIcon(PhLaptop, 'LaptopMinimalCheck');
export const LayersPlus = wardoIcon(PhStackPlus, 'LayersPlus');
export const LineSquiggle = wardoIcon(PhWaveSine, 'LineSquiggle');
export const ListChevronsDownUp = wardoIcon(PhArrowsInLineVertical, 'ListChevronsDownUp');
export const ListChevronsUpDown = wardoIcon(PhArrowsOutLineVertical, 'ListChevronsUpDown');
export const ListFilterPlus = wardoIcon(PhListPlus, 'ListFilterPlus');
export const MapMinus = wardoIcon(PhMapTrifold, 'MapMinus');
export const MapPinPen = wardoIcon(PhMapPin, 'MapPinPen');
export const MapPlus = wardoIcon(PhMapPinPlus, 'MapPlus');
export const Mars = wardoIcon(PhGenderMale, 'Mars');
export const MarsStroke = wardoIcon(PhGenderTransgender, 'MarsStroke');
export const MonitorCloud = wardoIcon(PhMonitor, 'MonitorCloud');
export const Motorbike = wardoIcon(PhMotorcycle, 'Motorbike');
export const MousePointer2Off = wardoIcon(PhCursor, 'MousePointer2Off');
export const NonBinary = wardoIcon(PhGenderNonbinary, 'NonBinary');
export const Panda = wardoIcon(PhPawPrint, 'Panda');
export const PanelLeftRightDashed = wardoIcon(PhSidebarSimple, 'PanelLeftRightDashed');
export const PanelTopBottomDashed = wardoIcon(PhRectangleDashed, 'PanelTopBottomDashed');
export const ReceiptTurkishLira = wardoIcon(PhReceipt, 'ReceiptTurkishLira');
export const RectangleCircle = wardoIcon(PhRectangle, 'RectangleCircle');
export const RectangleGoggles = wardoIcon(PhVirtualReality, 'RectangleGoggles');
export const Rose = wardoIcon(PhFlower, 'Rose');
export const RotateCcwKey = wardoIcon(PhKey, 'RotateCcwKey');
export const RulerDimensionLine = wardoIcon(PhRuler, 'RulerDimensionLine');
export const SaudiRiyal = wardoIcon(PhCurrencyCircleDollar, 'SaudiRiyal');
export const ScanHeart = wardoIcon(PhHeartbeat, 'ScanHeart');
export const Scooter = wardoIcon(PhScooter, 'Scooter');
export const SearchAlert = wardoIcon(PhMagnifyingGlass, 'SearchAlert');
export const ShieldUser = wardoIcon(PhShield, 'ShieldUser');
export const Shredder = wardoIcon(PhTrash, 'Shredder');
export const Shrimp = wardoIcon(PhShrimp, 'Shrimp');
export const SoapDispenserDroplet = wardoIcon(PhHandSoap, 'SoapDispenserDroplet');
export const SolarPanel = wardoIcon(PhSolarPanel, 'SolarPanel');
export const SplinePointer = wardoIcon(PhBezierCurve, 'SplinePointer');
export const Spool = wardoIcon(PhSpiral, 'Spool');
export const Spotlight = wardoIcon(PhLamp, 'Spotlight');
export const SquareDashedTopSolid = wardoIcon(PhSquare, 'SquareDashedTopSolid');
export const SquarePause = wardoIcon(PhPause, 'SquarePause');
export const SquareRoundCorner = wardoIcon(PhSquare, 'SquareRoundCorner');
export const SquareStar = wardoIcon(PhStar, 'SquareStar');
export const SquareStop = wardoIcon(PhStop, 'SquareStop');
export const SquaresExclude = wardoIcon(PhExcludeSquare, 'SquaresExclude');
export const SquaresIntersect = wardoIcon(PhIntersectSquare, 'SquaresIntersect');
export const SquaresSubtract = wardoIcon(PhSubtractSquare, 'SquaresSubtract');
export const SquaresUnite = wardoIcon(PhUniteSquare, 'SquaresUnite');
export const SquircleDashed = wardoIcon(PhCircleDashed, 'SquircleDashed');
export const Stone = wardoIcon(PhHexagon, 'Stone');
export const TextWrap = wardoIcon(PhTextIndent, 'TextWrap');
export const Toilet = wardoIcon(PhToilet, 'Toilet');
export const ToolCase = wardoIcon(PhToolbox, 'ToolCase');
export const Toolbox = wardoIcon(PhToolbox, 'Toolbox');
export const Transgender = wardoIcon(PhGenderTransgender, 'Transgender');
export const TriangleDashed = wardoIcon(PhTriangleDashed, 'TriangleDashed');
export const TruckElectric = wardoIcon(PhTruck, 'TruckElectric');
export const TurkishLira = wardoIcon(PhCurrencyCircleDollar, 'TurkishLira');
export const Turntable = wardoIcon(PhVinylRecord, 'Turntable');
export const UserLock = wardoIcon(PhLock, 'UserLock');
export const UserStar = wardoIcon(PhUser, 'UserStar');
export const Van = wardoIcon(PhVan, 'Van');
export const VectorSquare = wardoIcon(PhBoundingBox, 'VectorSquare');
export const Venus = wardoIcon(PhGenderFemale, 'Venus');
export const VenusAndMars = wardoIcon(PhGenderIntersex, 'VenusAndMars');
export const WavesArrowDown = wardoIcon(PhWaves, 'WavesArrowDown');
export const WavesArrowUp = wardoIcon(PhWaves, 'WavesArrowUp');
export const WavesLadder = wardoIcon(PhLadder, 'WavesLadder');
export const WeightTilde = wardoIcon(PhScales, 'WeightTilde');
export const WifiCog = wardoIcon(PhWifiHigh, 'WifiCog');
export const WifiPen = wardoIcon(PhWifiHigh, 'WifiPen');
export const WifiSync = wardoIcon(PhWifiHigh, 'WifiSync');
export const WindArrowDown = wardoIcon(PhWind, 'WindArrowDown');
