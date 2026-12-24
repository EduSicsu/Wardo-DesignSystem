export interface Counterpart {
  /** Figma node of the published master in the Wardo DS file. */
  figma?: string;
  /** Closest SwiftUI and Jetpack Compose source. A name here is not a claim of visual or behavioural parity. */
  swiftUI?: string;
  compose?: string;
}
/** Checked against coverage/registry.json and the native sources by tests/storybook-inventory.test.ts. */
export const inventory: Record<string, Record<string, Counterpart>> = {
  Foundations: {
    WardoProvider: { compose: 'WardoTheme' },
    Divider: { figma: '1543:69450', swiftUI: 'WardoDivider', compose: 'WardoDivider' },
  },
  Actions: {
    Button: { figma: '1531:25362', swiftUI: 'WardoButton', compose: 'WardoButton' },
    ToggleButton: { figma: '1531:149994', compose: 'WardoToggleButton' },
    ButtonGroup: { figma: '1531:26215' },
    SplitButton: { figma: '2397:9379', compose: 'WardoSplitButton' },
    FloatingActionButton: { figma: '1531:29583', compose: 'WardoFloatingActionButton' },
    FABMenu: { figma: '1531:22423' },
    ProviderButton: { figma: '1531:23260' },
    Link: { figma: '1531:24320', swiftUI: 'WardoLink' },
  },
  Menus: {
    MenuButton: { figma: '1531:46484', swiftUI: 'WardoMenu' },
    ContextMenu: { figma: '1543:69428', swiftUI: 'NativeContextMenuModifier', compose: 'WardoContextMenu' },
    MenuSurface: { figma: '1543:62893' },
    MenuActionItem: { figma: '1531:44461', swiftUI: 'WardoMenuItem', compose: 'WardoMenuItem' },
    MenuDivider: { figma: '1543:69441' },
    MenuGroupLabel: { figma: '1465:1917' },
  },
  Inputs: {
    TextField: { figma: '1531:153013', swiftUI: 'WardoTextField', compose: 'WardoTextField' },
    TextArea: { figma: '1531:154760' },
    PasswordField: { figma: '1531:156521' },
    SearchField: { figma: '1531:158362', swiftUI: 'WardoSearchField' },
    NumberField: { figma: '1531:160340' },
    AmountField: { figma: '3256:58165' },
    Select: { figma: '1531:166415' },
    ComboBox: { figma: '1531:170357' },
    ValuePicker: { figma: '1531:168206' },
    Stepper: { figma: '1531:182379', swiftUI: 'WardoStepper', compose: 'WardoStepper' },
    DatePicker: { figma: '1531:184223', swiftUI: 'WardoDatePicker', compose: 'WardoDatePicker' },
    TimePicker: { swiftUI: 'WardoTimePicker', compose: 'WardoTimePicker' },
    DateComposition: { figma: '3254:57466' },
    DataInput: { figma: '3254:57119' },
    LocationField: { figma: '3254:57769' },
    PostalAddress: { figma: '3256:58164' },
    TokenField: { figma: '1531:173832' },
    ReorderableTokenField: { figma: '1531:43048' },
    FieldChrome: { figma: '1967:116967' },
    FieldContent: { figma: '1967:117079' },
    FieldSupportingText: { figma: '1967:117087' },
  },
  Selection: {
    Checkbox: { figma: '1531:161900', swiftUI: 'WardoCheckbox', compose: 'WardoCheckbox' },
    Radio: { figma: '2047:33448', compose: 'WardoRadio' },
    RadioGroup: { figma: '1531:162601' },
    Switch: { figma: '1531:163992', swiftUI: 'WardoToggle', compose: 'WardoSwitch' },
    Slider: { figma: '1531:176245', swiftUI: 'WardoSlider', compose: 'WardoSlider' },
    RangeSlider: { figma: '1531:178010', compose: 'WardoRangeSlider' },
    SliderControl: { figma: '2156:36351' },
    SegmentSelection: { figma: '1531:151910', swiftUI: 'WardoSegmentedControl', compose: 'WardoSegmentedControl' },
    SelectionList: { figma: '1531:164669' },
  },
  Chips: {
    ActionChip: { figma: '1531:20475', swiftUI: 'WardoChip' },
    FilterChip: { figma: '2096:64409', compose: 'WardoFilterChip' },
    InputChip: { figma: '2817:117486', compose: 'WardoInputChip' },
    ChipGroup: { figma: '1531:42842' },
    SelectableChipGroup: { figma: '1531:42950' },
    CollapsibleChipGroup: { figma: '1531:43040' },
  },
  Navigation: {
    NavigationItem: { figma: '2197:38783', swiftUI: 'WardoAppleNavigationItem', compose: 'WardoNavigationItem' },
    NavigationBar: { figma: '2197:38950', compose: 'WardoNavigationBar' },
    BottomNavigationBar: { figma: '1531:196957', compose: 'WardoNavigationBar' },
    SideNavigation: { figma: '1531:198263', swiftUI: 'WardoSidebar', compose: 'WardoSidebar' },
    NavigationRail: { compose: 'WardoNavigationRail' },
    WebHeader: { figma: '1531:202027' },
    Toolbar: { figma: '1531:22103', swiftUI: 'WardoToolbar', compose: 'WardoPlatformToolbar' },
    Tabs: { figma: '1531:200102', swiftUI: 'WardoTabView', compose: 'WardoTabs' },
    TabItem: { figma: '2306:12059' },
    Breadcrumbs: { figma: '1531:200587' },
    Pagination: { figma: '1531:200950' },
    PageIndicators: { figma: '2398:20179', swiftUI: 'WardoPageControl' },
    AlphabeticalIndex: { figma: '2602:8826', swiftUI: 'WardoIndexBar' },
  },
  Feedback: {
    Banner: { figma: '3159:3463', swiftUI: 'WardoNotice' },
    Notification: { figma: '3087:3648', swiftUI: 'WardoNotification' },
    Snackbar: { figma: '3073:43268', compose: 'WardoSnackbar' },
    DismissibleNotice: {},
    OperationFeedback: { figma: '3159:3912' },
    Badge: { figma: '1543:69442', compose: 'WardoBadge' },
    StatusLabel: { figma: '3131:3776' },
    ProgressIndicator: { figma: '2167:84603', swiftUI: 'WardoProgress', compose: 'WardoProgress' },
    CircularProgressIndicator: { figma: '2167:84889', swiftUI: 'WardoProgress', compose: 'WardoProgress' },
    LoadingIndicator: { figma: '2167:84553' },
    LoadingSpinner: { figma: '1531:26130' },
    Skeleton: { figma: '3124:3018' },
  },
  Overlays: {
    Dialog: { figma: '3133:7342', swiftUI: 'NativeAlertModifier', compose: 'WardoDialog' },
    BottomSheet: { figma: '3073:43507', swiftUI: 'NativeSheetModifier', compose: 'WardoBottomSheet' },
    SideSheet: { figma: '3073:43444' },
    ModalDrawer: { figma: '1543:69448', compose: 'WardoModalDrawer' },
    CommandSheet: { figma: '3188:5512' },
    Tooltip: { figma: '3133:7602', swiftUI: 'NativeTooltip', compose: 'WardoTooltip' },
    NotificationScrim: { figma: '3073:42687', swiftUI: 'WardoBackdrop' },
  },
  Content: {
    Accordion: { figma: '2601:7933', swiftUI: 'WardoDisclosure' },
    AccordionGroup: { figma: '2886:32415' },
    ContentCard: { figma: '2601:7762', compose: 'WardoCard' },
    ContentGrid: { figma: '3034:38910', compose: 'WardoContentGrid' },
    Carousel: { figma: '2603:8960' },
    CarouselItem: { figma: '2903:33843' },
    ImageSlate: { figma: '3037:38809' },
    Avatar: { swiftUI: 'WardoAvatar' },
    MetadataTag: { figma: '2601:7659' },
    CodeSnippet: { figma: '2602:8674' },
    CodeBlock: { figma: '3004:38618' },
    CodeCopyFeedback: { figma: '2994:38398' },
    TextList: { figma: '3044:39130' },
    TextListItem: { figma: '3044:38977' },
  },
  'Data display': {
    StructuredList: { figma: '2698:34220', swiftUI: 'WardoList', compose: 'WardoList' },
    ListItem: { figma: '2628:11094', swiftUI: 'WardoListRow', compose: 'WardoListItem' },
    ListSectionHeader: { figma: '2598:7076', swiftUI: 'WardoSection' },
    ListSectionFooter: { figma: '2598:7107', swiftUI: 'WardoSection' },
    DataTable: { figma: '2602:8007' },
    TreeView: { figma: '2602:8501' },
    TreeNodeItem: { figma: '3016:40016' },
    TreeDisclosure: { figma: '3016:39983' },
  },
  Patterns: {
    FormErrorSummary: { figma: '3135:654' },
    Recovery: { figma: '3137:1539' },
  },
  Icons: {
    Icon: { figma: '906:5837', swiftUI: 'WardoSystemIcon', compose: 'WardoNavigationArtwork' },
    ArtworkIcon: { figma: '1531:45479', compose: 'WardoToolbarArtwork' },
    FlowerArtwork: { figma: '1945:10351' },
  },
};
const all: Record<string, Counterpart> = Object.assign({}, ...Object.values(inventory));
export const figmaUrl = (node: string) => `https://www.figma.com/design/rkJclvwYpmw9ja5vUwkl3P/Wardo-DS?node-id=${node.replace(':', '-')}`;

/** Component docs: a short description, then the Figma master and closest native sources. */
export function componentDocs(name: string, description: string, story?: object) {
  const { figma, swiftUI, compose } = all[name];
  const links = [
    figma && `[Figma master](${figmaUrl(figma)})`,
    swiftUI && `SwiftUI \`${swiftUI}\``,
    compose && `Compose \`${compose}\``,
  ].filter(Boolean).join(' · ');
  return { docs: { description: { component: [description, links].filter(Boolean).join('\n\n') }, ...(story ? { story } : {}) } };
}
/** Overlays opened on load would cover the whole docs page, so they get their own frame there. */
export const framed = { inline: false, height: '420px' };
