import * as React from "react"

import {
  ActionBar,
  ActionBarBody,
  ActionBarClose,
  ActionBarContent,
  ActionBarSeparator,
  ActionBarTrigger,
  ActionBarValue,
  useIsMobile,
} from "@viora-studio/ui-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@viora-studio/ui-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@viora-studio/ui-react"
import { AspectRatio } from "@viora-studio/ui-react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@viora-studio/ui-react"
import { Badge } from "@viora-studio/ui-react"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@viora-studio/ui-react"
import { Button } from "@viora-studio/ui-react"
import SiteFooter from "@/components/site-footer"
import SiteHeader from "@/components/site-header"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from "@viora-studio/ui-react"
import { Calendar } from "@viora-studio/ui-react"
import { DateTimePicker } from "@viora-studio/ui-react"
import { PhoneInput } from "@viora-studio/ui-react"
import {
  Editable,
  EditableArea,
  EditableCancelTrigger,
  EditableControl,
  EditableEditTrigger,
  EditableInput,
  EditablePreview,
  EditableSubmitTrigger,
} from "@viora-studio/ui-react"
import { TagsInput, TagsInputContext, TagsInputItem } from "@viora-studio/ui-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@viora-studio/ui-react"
import { Checkbox } from "@viora-studio/ui-react"
import { Input } from "@viora-studio/ui-react"
import { Label } from "@viora-studio/ui-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@viora-studio/ui-react"
import { Progress } from "@viora-studio/ui-react"
import {
  RadioGroup,
  RadioGroupItem,
} from "@viora-studio/ui-react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@viora-studio/ui-react"
import { Separator } from "@viora-studio/ui-react"
import { Slider } from "@viora-studio/ui-react"
import { Switch } from "@viora-studio/ui-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@viora-studio/ui-react"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@viora-studio/ui-react"
import { Textarea } from "@viora-studio/ui-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@viora-studio/ui-react"


import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@viora-studio/ui-react"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@viora-studio/ui-react"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
} from "@viora-studio/ui-react"
import { ButtonGroup } from "@viora-studio/ui-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@viora-studio/ui-react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@viora-studio/ui-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@viora-studio/ui-react"
import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@viora-studio/ui-react"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@viora-studio/ui-react"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@viora-studio/ui-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@viora-studio/ui-react"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@viora-studio/ui-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@viora-studio/ui-react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@viora-studio/ui-react"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@viora-studio/ui-react"
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@viora-studio/ui-react"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@viora-studio/ui-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@viora-studio/ui-react"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@viora-studio/ui-react"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@viora-studio/ui-react"
import {
  Kbd,
  KbdGroup,
} from "@viora-studio/ui-react"
import {
  Marker,
  MarkerContent,
} from "@viora-studio/ui-react"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@viora-studio/ui-react"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "@viora-studio/ui-react"
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@viora-studio/ui-react"
import {
  NativeSelect,
  NativeSelectOption,
} from "@viora-studio/ui-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@viora-studio/ui-react"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@viora-studio/ui-react"
import {
  Questionnaire,
} from "@viora-studio/ui-react"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@viora-studio/ui-react"
import { ScrollArea } from "@viora-studio/ui-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@viora-studio/ui-react"
import { Skeleton } from "@viora-studio/ui-react"
import { Spinner } from "@viora-studio/ui-react"
import {
  toast,
  Toaster,
} from "@viora-studio/ui-react"
import { Toggle } from "@viora-studio/ui-react"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@viora-studio/ui-react"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceLine,
  TraceTitle,
} from "@viora-studio/ui-react"
import {
  Archive,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Plus,
  Pencil,
  Search as SearchIcon,
  Settings,
  Share2,
  Trash2,
  X,
} from "lucide-react"

export type ComponentInfo = {
  id: string
  name: string
  category: string
  beta?: boolean
}

type ComponentDetailProps = {
  component: ComponentInfo
  components: ComponentInfo[]
  onNavigate: (path: string) => void
  basePath: string
}

const categoryDescriptions: Record<string, string> = {
  Actions:
    "Give users a clear way to trigger an operation. Action components should make the result of an interaction obvious and keep related actions visually consistent.",
  "Data display":
    "Present information in a way that is easy to scan and understand. Use this component to add structure, context, and visual hierarchy to your content.",
  Feedback:
    "Communicate what is happening after a user action. Feedback components help users understand progress, success, warnings, and errors.",
  Forms:
    "Collect input in a predictable and accessible way. Pair form controls with labels, clear instructions, and useful validation messages.",
  Layout:
    "Organise content into clear sections and predictable structures. Layout components help build interfaces that remain consistent as they grow.",
  Messaging:
    "Display conversations and message content with a clear reading order and enough context to understand each interaction.",
  Navigation:
    "Help users understand where they are and move between related sections without losing context.",
  Overlays:
    "Show contextual content above the current interface. Keep overlays focused and provide an obvious way to close or dismiss them.",
  Utilities:
    "Handle supporting interface behaviour and presentation that does not fit into a single content or interaction category.",
}

const componentDescriptions: Record<string, string> = {
  "action-bar":
    "Show contextual actions for selected items in a floating toolbar.",
  "aspect-ratio":
    "Reserve a predictable space for media such as images and video. Aspect ratio containers prevent content from jumping while assets load.",
  calendar:
    "Let users browse dates and select a day or a range. Calendars work well for scheduling, booking, and date-based filters.",
  "date-time-picker":
    "Let users select a date and a time in one place. The combined picker is useful for appointments, bookings, and scheduling.",
  "phone-input":
    "Collect an international phone number with a country selector, dialling code, and country-specific format validation.",
  editable:
    "Edit text directly in place. Save with Enter or the check button, and discard changes with Escape or the cancel button.",
  "tags-input":
    "Collect multiple values as tags. Add tags with Enter or a comma, paste a comma-separated list, and remove individual tags or clear the field.",
  card:
    "Group related information and actions into a self-contained surface. Cards help users scan dashboards, settings, and collections of content.",
  separator:
    "Create a subtle visual break between related groups. Use separators to improve structure without adding unnecessary visual weight.",
  accordion:
    "Organise related information into expandable sections. An accordion keeps a page compact while allowing users to reveal the details they need.",
  alert:
    "Bring important information to the user's attention without interrupting the current task. Use variants to distinguish neutral updates from critical messages.",
  avatar:
    "Represent a person, team, or account with an image or initials. Avatars work best when paired with a name or another clear identifier.",
  badge:
    "Show a short status, category, or attribute beside related content. Keep badge labels brief so they remain easy to scan.",
  breadcrumb:
    "Show the current location within a hierarchy and let users move back to parent sections.",
  button:
    "Trigger an action such as saving a form, opening a dialog, or moving to the next step. Use clear labels and reserve destructive styling for irreversible actions.",
  checkbox:
    "Let users select one or more independent options. Use a checkbox when several choices can be active at the same time.",
  input:
    "Collect a short value such as a name, email address, or search query. Always provide a visible label and an example when the expected format is not obvious.",
  popover:
    "Display small pieces of contextual content next to a trigger. Use a popover for lightweight interactions that do not need a full dialog.",
  progress:
    "Show how much of a task has been completed. Include a label or value when users need to understand what the progress refers to.",
  "radio-group":
    "Let users choose exactly one option from a small set. Use labels that make each choice easy to compare.",
  select:
    "Let users choose one value from a predefined list when showing every option inline would take too much space.",
  slider:
    "Allow users to select a numeric value or range from a defined interval. Display the current value when precision matters.",
  switch:
    "Represent an immediate on or off setting. Use a clear label that explains what changes when the switch is enabled.",
  table:
    "Present structured information in rows and columns. Keep column labels clear and align values consistently to make comparisons easier.",
  tabs:
    "Separate related content into peer sections while keeping the surrounding page in place. Use short labels and a clear active state.",
  textarea:
    "Collect longer text such as comments, descriptions, or messages. Set a useful initial size and provide guidance about expected content.",
  tooltip:
    "Reveal a short explanation when users point to or focus an interface element. Keep tooltip content supplementary rather than essential.",
}

function navigateBackWithTransition(
  event: React.MouseEvent<HTMLAnchorElement>,
  onNavigate: (path: string) => void,
) {
  event.preventDefault()

  const transitionDocument = document as Document & {
    startViewTransition?: (callback: () => void) => unknown
  }

  const navigate = () => onNavigate("/")

  if (typeof transitionDocument.startViewTransition === "function") {
    transitionDocument.startViewTransition(navigate)
    return
  }

  navigate()
}

function ComponentPreview({
  id,
  basePath,
  onNavigate,
}: {
  id: string
  basePath: string
  onNavigate: (path: string) => void
}) {
  const [checked, setChecked] = React.useState(true)
  const [enabled, setEnabled] = React.useState(false)
  const [sliderValue, setSliderValue] = React.useState([64])
  const [progress, setProgress] = React.useState(64)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [drawerOpen, setDrawerOpen] = React.useState(false)
  const isMobile = useIsMobile()
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [selectedPage, setSelectedPage] = React.useState(2)
  const [selectedView, setSelectedView] = React.useState<string[]>(["grid"])
  const [otp, setOtp] = React.useState("123")
  const [detailsOpen, setDetailsOpen] = React.useState(true)
  const [selectedDateTime, setSelectedDateTime] = React.useState<Date | undefined>(new Date(2026, 10, 25, 14, 30))
  const [phoneNumber, setPhoneNumber] = React.useState("")
  const [projectName, setProjectName] = React.useState("Viora design system")
  const [projectTags, setProjectTags] = React.useState(["React", "Base UI", "Viora"])

  const chartConfig = {
    visitors: {
      label: "Visitors",
      color: "var(--chart-1)",
    },
    signups: {
      label: "Signups",
      color: "var(--chart-2)",
    },
    desktop: {
      label: "Desktop",
      color: "var(--chart-3)",
    },
    mobile: {
      label: "Mobile",
      color: "var(--chart-4)",
    },
    tablet: {
      label: "Tablet",
      color: "var(--chart-5)",
    },
  }

  switch (id) {
    case "action-bar":
      return (
        <ActionBar>
          <ActionBarTrigger render={<Button variant="outline" />}>
            Open
          </ActionBarTrigger>
          <ActionBarContent aria-label="Bulk actions">
            <ActionBarValue count={3} />
            <ActionBarSeparator />
            <ActionBarBody>
              <Button variant="ghost">
                <Pencil />
                <span className="max-sm:sr-only">Edit</span>
              </Button>
              <Button variant="ghost">
                <Download />
                <span className="max-sm:sr-only">Export</span>
              </Button>
              <Button variant="ghost">
                <Archive />
                <span className="max-sm:sr-only">Archive</span>
              </Button>
              <ActionBarSeparator />
              <Button variant="secondary-destructive">
                <Trash2 />
                <span className="max-sm:sr-only">Delete</span>
              </Button>
            </ActionBarBody>
            <ActionBarSeparator />
            <ActionBarClose render={<Button variant="ghost" size="icon" />}>
              <X aria-hidden="true" />
            </ActionBarClose>
          </ActionBarContent>
        </ActionBar>
      )

    case "accordion":
      return (
        <Accordion defaultValue={["details"]} className="w-full max-w-lg">
          <AccordionItem value="details">
            <AccordionTrigger>What is this component?</AccordionTrigger>
            <AccordionContent>
              It keeps related content organised and reveals details on demand.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="usage">
            <AccordionTrigger>When should I use it?</AccordionTrigger>
            <AccordionContent>
              Use it when users may only need some of the information on the page.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )

    case "alert":
      return (
        <Alert className="max-w-lg">
          <AlertTitle>Your changes are saved</AlertTitle>
          <AlertDescription>
            The latest updates are now available in your workspace.
          </AlertDescription>
        </Alert>
      )

    case "alert-dialog":
      return (
        <AlertDialog>
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            Delete project
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this project?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. All project data will be permanently
                removed.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction variant="destructive">
                Delete project
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )

    case "aspect-ratio":
      return (
        <AspectRatio
          ratio={16 / 9}
          className="grid max-w-lg place-items-center rounded-xl bg-muted text-sm text-muted-foreground"
        >
          16:9 content area
        </AspectRatio>
      )

    case "attachment":
      return (
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Attachment state="done">
            <AttachmentMedia>
              <FileText />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>project-brief.pdf</AttachmentTitle>
              <AttachmentDescription>PDF document · 2.4 MB</AttachmentDescription>
            </AttachmentContent>
            <Badge variant="secondary">Ready</Badge>
          </Attachment>

          <Attachment state="uploading">
            <AttachmentMedia>
              <Spinner />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>design-assets.zip</AttachmentTitle>
              <AttachmentDescription>Uploading · 68%</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </div>
      )

    case "avatar":
      return (
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarImage
                src="https://avatars.githubusercontent.com/u/119365213"
                alt="Rodrigo Ferreira"
              />
              <AvatarFallback>RF</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">Rodrigo Ferreira</p>
              <p className="text-xs text-muted-foreground">Software Developer</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarFallback>RF</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium">Rodrigo Ferreira</p>
              <p className="text-xs text-muted-foreground">Fallback</p>
            </div>
          </div>
        </div>
      )

    case "badge":
      return (
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="brand">Brand</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="beta">Beta</Badge>
        </div>
      )

    case "breadcrumb":
      return (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink
                href={`${basePath}/`}
                onClick={(event) => navigateBackWithTransition(event, onNavigate)}
              >
                Workspace
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink
                href={`${basePath}/`}
                onClick={(event) => navigateBackWithTransition(event, onNavigate)}
              >
                Projects
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Design system</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      )

    case "bubble":
      return (
        <BubbleGroup className="w-full max-w-md">
          <Bubble align="start" variant="secondary">
            <BubbleContent>
              Hey! Have you reviewed the latest design?
            </BubbleContent>
          </Bubble>
          <Bubble align="end">
            <BubbleContent>
              Yes! Looks great. I left a few comments.
            </BubbleContent>
          </Bubble>
          <Bubble align="start" variant="muted">
            <BubbleContent>Perfect, thanks!</BubbleContent>
          </Bubble>
        </BubbleGroup>
      )

    case "button-group":
      return (
        <div className="flex flex-col items-start gap-3">
          <ButtonGroup>
            <Button variant="default" size="sm">
              Refresh
            </Button>
            <Button variant="default" size="sm" aria-label="Continue">
              <ChevronRight />
            </Button>
          </ButtonGroup>

          <ButtonGroup orientation="vertical">
            <Button variant="outline" size="sm">
              Edit
            </Button>
            <Button variant="outline" size="sm">
              Duplicate
            </Button>
            <Button variant="outline" size="sm">
              Archive
            </Button>
          </ButtonGroup>
        </div>
      )

    case "button":
      return (
        <div className="flex flex-wrap gap-2">
          <Button>Save changes</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Cancel</Button>
          <Button variant="destructive">Delete</Button>
          <Button variant="brand">Brand</Button>
          <Button variant="secondary-destructive">Remove</Button>
        </div>
      )

    case "calendar":
      return (
        <div className="rounded-xl border p-3">
          <Calendar mode="single" />
        </div>
      )

    case "date-time-picker":
      return (
        <div className="w-full overflow-x-auto">
          <DateTimePicker
            value={selectedDateTime}
            onChange={setSelectedDateTime}
          />
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Selected: {selectedDateTime?.toLocaleString() ?? "No date selected"}
          </p>
        </div>
      )

    case "phone-input":
      return (
        <div className="w-full max-w-sm space-y-3">
          <PhoneInput value={phoneNumber} onChange={setPhoneNumber} />
          <p className="text-center text-xs text-muted-foreground">
            Phone number: {phoneNumber || "No phone number entered"}
          </p>
        </div>
      )

    case "editable":
      return (
        <div className="w-full max-w-sm space-y-3">
          <Label htmlFor="editable-project-name">Project name</Label>
          <Editable value={projectName} onValueChange={setProjectName} name="projectName">
            <EditableArea>
              <EditableInput id="editable-project-name" aria-label="Project name" />
              <EditablePreview aria-label={`Edit project name: ${projectName || "Untitled"}`} />
            </EditableArea>
            <EditableControl>
              <EditableEditTrigger><Pencil aria-hidden="true" /></EditableEditTrigger>
              <EditableSubmitTrigger><Check aria-hidden="true" /></EditableSubmitTrigger>
              <EditableCancelTrigger><X aria-hidden="true" /></EditableCancelTrigger>
            </EditableControl>
          </Editable>
          <p className="text-xs text-muted-foreground">Click the name to edit. Enter saves; Escape cancels.</p>
          <p className="text-xs text-muted-foreground" aria-live="polite">Saved value: {projectName || "Untitled"}</p>
        </div>
      )

    case "tags-input":
      return (
        <div className="w-full max-w-sm space-y-3">
          <Label htmlFor="project-tags">Project tags</Label>
          <TagsInput value={projectTags} onValueChange={setProjectTags} inputId="project-tags" name="tags">
            <TagsInputContext>
              {({ value }) => value.map((tag) => <TagsInputItem key={tag} value={tag}>{tag}</TagsInputItem>)}
            </TagsInputContext>
          </TagsInput>
          <p className="text-xs text-muted-foreground">Press Enter or comma to add a tag. Paste a list to add several at once.</p>
          <p className="text-xs text-muted-foreground" aria-live="polite">{projectTags.length} tags: {projectTags.join(", ") || "No tags added"}</p>
        </div>
      )

    case "card":
      return (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Project overview</CardTitle>
            <CardDescription>A quick summary of your workspace.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Completion</span>
              <Badge variant="secondary">64%</Badge>
            </div>
            <Progress value={64} className="mt-3" />
          </CardContent>
        </Card>
      )

    case "carousel":
      return (
        <Carousel className="w-full max-w-sm">
          <CarouselContent>
            {["Design system", "Mobile application", "Website refresh"].map(
              (title, index) => (
                <CarouselItem key={title}>
                  <Card>
                    <CardHeader>
                      <CardTitle>{title}</CardTitle>
                      <CardDescription>Project {index + 1} of 3</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid h-24 place-items-center rounded-xl bg-muted text-sm text-muted-foreground">
                        Slide {index + 1}
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              )
            )}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      )

    case "chart":
      return (
        <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="min-w-0 rounded-xl border bg-card p-4">
            <div className="mb-3">
              <p className="text-sm font-medium">Area chart</p>
              <p className="text-xs text-muted-foreground">Weekly visitors</p>
            </div>
            <ChartContainer config={chartConfig} className="h-44 w-full">
              <AreaChart
                data={[
                  { day: "Mon", visitors: 24 },
                  { day: "Tue", visitors: 38 },
                  { day: "Wed", visitors: 31 },
                  { day: "Thu", visitors: 52 },
                  { day: "Fri", visitors: 45 },
                  { day: "Sat", visitors: 68 },
                  { day: "Sun", visitors: 59 },
                ]}
              >
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area
                  dataKey="visitors"
                  type="monotone"
                  stroke="var(--color-visitors)"
                  fill="var(--color-visitors)"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </div>

          <div className="min-w-0 rounded-xl border bg-card p-4">
            <div className="mb-3">
              <p className="text-sm font-medium">Bar chart</p>
              <p className="text-xs text-muted-foreground">Visitors and signups</p>
            </div>
            <ChartContainer config={chartConfig} className="h-44 w-full">
              <BarChart
                data={[
                  { day: "Mon", visitors: 24, signups: 12 },
                  { day: "Tue", visitors: 38, signups: 19 },
                  { day: "Wed", visitors: 31, signups: 15 },
                  { day: "Thu", visitors: 52, signups: 27 },
                  { day: "Fri", visitors: 45, signups: 22 },
                ]}
              >
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="visitors" fill="var(--color-visitors)" radius={4} />
                <Bar dataKey="signups" fill="var(--color-signups)" radius={4} />
              </BarChart>
            </ChartContainer>
          </div>

          <div className="min-w-0 rounded-xl border bg-card p-4">
            <div className="mb-3">
              <p className="text-sm font-medium">Line chart</p>
              <p className="text-xs text-muted-foreground">Traffic by device</p>
            </div>
            <ChartContainer config={chartConfig} className="h-44 w-full">
              <LineChart
                data={[
                  { day: "Mon", desktop: 42, mobile: 28 },
                  { day: "Tue", desktop: 48, mobile: 35 },
                  { day: "Wed", desktop: 39, mobile: 43 },
                  { day: "Thu", desktop: 58, mobile: 46 },
                  { day: "Fri", desktop: 54, mobile: 51 },
                ]}
              >
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line dataKey="desktop" type="monotone" stroke="var(--color-desktop)" strokeWidth={2} dot={false} />
                <Line dataKey="mobile" type="monotone" stroke="var(--color-mobile)" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
          </div>

          <div className="min-w-0 rounded-xl border bg-card p-4">
            <div className="mb-3">
              <p className="text-sm font-medium">Pie chart</p>
              <p className="text-xs text-muted-foreground">Visitors by device</p>
            </div>
            <ChartContainer config={chartConfig} className="h-44 w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                <Pie
                  data={[
                    { name: "desktop", value: 48 },
                    { name: "mobile", value: 36 },
                    { name: "tablet", value: 16 },
                  ]}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={42}
                  outerRadius={68}
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {[
                    { name: "desktop" },
                    { name: "mobile" },
                    { name: "tablet" },
                  ].map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={`var(--color-${entry.name})`}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          </div>
        </div>
      )

    case "checkbox":
      return (
        <div className="flex items-center gap-2">
          <Checkbox
            id="detail-checkbox"
            checked={checked}
            onCheckedChange={(value) => setChecked(value === true)}
          />
          <Label htmlFor="detail-checkbox">Send me product updates</Label>
        </div>
      )

    case "code-block":
      return (
        <CodeBlock className="w-full max-w-lg">
          <CodeBlockHeader>
            <CodeBlockTitle>hello.ts</CodeBlockTitle>
            <CodeBlockCopyButton value={'const greeting = "Hello, Viora!"'} />
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers>
            const greeting = "Hello, Viora!"
            {"\n"}console.log(greeting)
          </CodeBlockContent>
        </CodeBlock>
      )

    case "collapsible":
      return (
        <Collapsible
          open={detailsOpen}
          onOpenChange={setDetailsOpen}
          className="w-full max-w-sm space-y-3"
        >
          <div className="flex items-center justify-between rounded-xl border p-3">
            <div className="text-sm font-medium">Release notes</div>
            <CollapsibleTrigger
              render={
                <Button variant="ghost" size="sm">
                  {detailsOpen ? "Hide" : "Show"}
                  <ChevronDown className="ml-1 size-4" />
                </Button>
              }
            />
          </div>
          <CollapsibleContent className="rounded-xl bg-muted p-3 text-sm text-muted-foreground">
            Updated components and refined interaction states.
          </CollapsibleContent>
        </Collapsible>
      )

    case "combobox":
      return (
        <Combobox
          items={[
            "Amsterdam",
            "Berlin",
            "Lisbon",
            "London",
            "Paris",
            "Rome",
          ]}
        >
          <ComboboxInput placeholder="Search for a city..." />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxItem value="Amsterdam">Amsterdam</ComboboxItem>
              <ComboboxItem value="Berlin">Berlin</ComboboxItem>
              <ComboboxItem value="Lisbon">Lisbon</ComboboxItem>
              <ComboboxItem value="London">London</ComboboxItem>
              <ComboboxItem value="Paris">Paris</ComboboxItem>
              <ComboboxItem value="Rome">Rome</ComboboxItem>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      )

    case "command":
      return (
        <Command className="w-full max-w-sm border">
          <CommandInput placeholder="Search commands..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem><SearchIcon /> Search files</CommandItem>
              <CommandItem><Settings /> Settings</CommandItem>
              <CommandItem><Plus /> Create a project</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      )

    case "context-menu":
      return (
        <ContextMenu>
          <ContextMenuTrigger>
            <div className="grid h-32 w-full max-w-sm place-items-center rounded-xl border border-dashed bg-muted/30 text-sm text-muted-foreground">
              Right click here to open the context menu
            </div>
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem><FileText /> Open</ContextMenuItem>
            <ContextMenuItem><Copy /> Copy</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">
              <Trash2 /> Delete
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      )

    case "dialog":
      return (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger render={<Button variant="outline" />}>
            Open dialog
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Share project</DialogTitle>
              <DialogDescription>
                Invite people to collaborate on this project.
              </DialogDescription>
            </DialogHeader>
            <Input placeholder="name@example.com" />
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setDialogOpen(false)}>
                Send invitation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )

    case "direction":
      return (
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <div dir="ltr" className="rounded-lg border p-3">
            Left to right <span className="ml-2">→</span>
          </div>
          <div dir="rtl" className="rounded-lg border p-3">
            Right to left <span className="mr-2">←</span>
          </div>
        </div>
      )

    case "drawer":
      return (
        <Drawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          showSwipeHandle={isMobile}
          swipeDirection={isMobile ? "down" : "right"}
        >
          <DrawerTrigger render={<Button variant="outline" />}>
            Open drawer
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Quick settings</DrawerTitle>
              <DrawerDescription>
                Manage your workspace preferences.
              </DrawerDescription>
            </DrawerHeader>
            <div className="px-6 pb-4 text-sm text-muted-foreground">
              Your settings are saved automatically.
            </div>
            <DrawerFooter>
              <Button onClick={() => setDrawerOpen(false)}>Done</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      )

    case "dropdown-menu":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" />}>
            Open menu <ChevronDown />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem><Settings /> Settings</DropdownMenuItem>
            <DropdownMenuItem><Share2 /> Share</DropdownMenuItem>
            <DropdownMenuItem variant="destructive">
              <Trash2 /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )

    case "empty":
      return (
        <Empty className="max-w-md">
          <EmptyHeader>
            <EmptyMedia variant="icon"><SearchIcon /></EmptyMedia>
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>
              Create your first project to start organising your work.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button><Plus /> Create project</Button>
          </EmptyContent>
        </Empty>
      )

    case "field":
      return (
        <FieldSet className="w-full max-w-sm">
          <FieldLegend>Profile details</FieldLegend>
          <Field>
            <FieldLabel htmlFor="field-name">Full name</FieldLabel>
            <Input id="field-name" placeholder="Alex Morgan" />
            <FieldDescription>
              Your name is visible to your team.
            </FieldDescription>
          </Field>
        </FieldSet>
      )

    case "hover-card":
      return (
        <HoverCard>
          <HoverCardTrigger render={<Button variant="link" className="px-0" />}>
            @rodriaum
          </HoverCardTrigger>
          <HoverCardContent>
            <div className="flex items-center gap-3">
              <Avatar><AvatarFallback>RF</AvatarFallback></Avatar>
              <div>
                <p className="font-medium">Rodrigo Ferreira</p>
                <p className="text-xs text-muted-foreground">@rodriaum</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Software developer building useful products.
            </p>
          </HoverCardContent>
        </HoverCard>
      )

    case "input-group":
      return (
        <InputGroup className="max-w-sm">
          <InputGroupAddon><SearchIcon /></InputGroupAddon>
          <InputGroupInput placeholder="Search projects..." />
          <InputGroupAddon align="inline-end">
            <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
          </InputGroupAddon>
        </InputGroup>
      )

    case "input-otp":
      return (
        <div className="space-y-3">
          <Label>Verification code</Label>
          <InputOTP maxLength={6} value={otp} onChange={setOtp}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
          <p className="text-xs text-muted-foreground">
            Enter the six digit code sent to your email.
          </p>
        </div>
      )

    case "input":
      return (
        <div className="grid w-full max-w-sm gap-2">
          <Label htmlFor="detail-input">Email address</Label>
          <Input id="detail-input" type="email" placeholder="name@example.com" />
        </div>
      )

    case "item":
      return (
        <div className="w-full max-w-sm">
          <Item variant="outline">
            <ItemMedia variant="icon">
              <Avatar><AvatarFallback>AM</AvatarFallback></Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Alex Morgan</ItemTitle>
              <ItemDescription>Product Designer</ItemDescription>
            </ItemContent>
            <Badge variant="secondary">Online</Badge>
          </Item>
        </div>
      )

    case "kbd":
      return (
        <div className="flex items-center gap-3 text-sm">
          <span>Open command menu</span>
          <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
        </div>
      )

    case "label":
      return (
        <div className="grid w-full max-w-sm gap-2">
          <Label htmlFor="detail-label">Workspace name</Label>
          <Input id="detail-label" defaultValue="Viora Studio" />
        </div>
      )

    case "marker":
      return (
        <div className="w-full max-w-sm space-y-4">
          <Marker variant="separator">
            <MarkerContent>Today</MarkerContent>
          </Marker>
          <Marker variant="border">
            <MarkerContent>New activity</MarkerContent>
          </Marker>
        </div>
      )

    case "menubar":
      return (
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>New project</MenubarItem>
              <MenubarItem>Open...</MenubarItem>
              <MenubarSeparator />
              <MenubarItem>Export</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Undo</MenubarItem>
              <MenubarItem>Redo</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>Zoom in</MenubarItem>
              <MenubarItem>Zoom out</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      )

    case "message-scroller":
      return (
        <div className="h-64 w-full max-w-sm overflow-hidden rounded-xl border">
          <MessageScrollerProvider>
            <MessageScroller className="h-full">
              <MessageScrollerViewport>
                <MessageScrollerContent className="gap-3 p-3">
                  <MessageScrollerItem>
                    <MessageGroup>
                      <Message>
                        <MessageAvatar>
                          <Avatar className="size-7">
                            <AvatarFallback>AM</AvatarFallback>
                          </Avatar>
                        </MessageAvatar>
                        <MessageContent>
                          <MessageHeader>Alex · 10:42</MessageHeader>
                          <Bubble variant="secondary">
                            <BubbleContent>Are we still meeting today?</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                      <Message align="end">
                        <MessageContent>
                          <MessageHeader>You · 10:43</MessageHeader>
                          <Bubble>
                            <BubbleContent>Yes, see you at 14:00!</BubbleContent>
                          </Bubble>
                        </MessageContent>
                      </Message>
                    </MessageGroup>
                  </MessageScrollerItem>
                </MessageScrollerContent>
              </MessageScrollerViewport>
            </MessageScroller>
          </MessageScrollerProvider>
        </div>
      )

    case "message":
      return (
        <MessageGroup className="w-full max-w-md">
          <Message>
            <MessageAvatar>
              <Avatar className="size-8"><AvatarFallback>AM</AvatarFallback></Avatar>
            </MessageAvatar>
            <MessageContent>
              <MessageHeader>Alex Morgan · 10:42</MessageHeader>
              <Bubble variant="secondary">
                <BubbleContent>Could you review the latest changes?</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
          <Message align="end">
            <MessageContent>
              <MessageHeader>You · 10:44</MessageHeader>
              <Bubble>
                <BubbleContent>Absolutely. I will take a look now.</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        </MessageGroup>
      )

    case "native-select":
      return (
        <div className="grid w-full max-w-xs gap-2">
          <Label htmlFor="region-select">Region</Label>
          <NativeSelect id="region-select" defaultValue="eu">
            <NativeSelectOption value="eu">Europe</NativeSelectOption>
            <NativeSelectOption value="na">North America</NativeSelectOption>
            <NativeSelectOption value="apac">Asia Pacific</NativeSelectOption>
          </NativeSelect>
        </div>
      )

    case "navigation-menu":
      return (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-64 gap-2 p-3">
                  <NavigationMenuLink href="#">Components</NavigationMenuLink>
                  <NavigationMenuLink href="#">Templates</NavigationMenuLink>
                  <NavigationMenuLink href="#">Documentation</NavigationMenuLink>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink href="#">About</NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )

    case "pagination":
      return (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(event) => {
                  event.preventDefault()
                  setSelectedPage((page) => Math.max(1, page - 1))
                }}
              />
            </PaginationItem>
            {[1, 2, 3].map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  href="#"
                  isActive={page === selectedPage}
                  onClick={(event) => {
                    event.preventDefault()
                    setSelectedPage(page)
                  }}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem><PaginationEllipsis /></PaginationItem>
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(event) => {
                  event.preventDefault()
                  setSelectedPage((page) => Math.min(3, page + 1))
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )

    case "popover":
      return (
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>
            Open popover
          </PopoverTrigger>
          <PopoverContent>
            A small surface for contextual actions and information.
          </PopoverContent>
        </Popover>
      )

    case "progress":
      return (
        <div className="w-full max-w-sm space-y-3">
          <div className="flex justify-between text-sm">
            <span>Upload progress</span>
            <span className="text-muted-foreground">{progress}%</span>
          </div>
          <Progress value={progress} />
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setProgress((value) => Math.max(0, value - 10))}
            >
              Less
            </Button>
            <Button
              size="sm"
              onClick={() => setProgress((value) => Math.min(100, value + 10))}
            >
              More
            </Button>
          </div>
        </div>
      )

    case "questionnaire":
      return (
        <Questionnaire className="w-full max-w-md">
          <div className="space-y-4">
            <div>
              <p className="font-medium">Choose your workspace plan</p>
              <p className="text-sm text-muted-foreground">
                You can change your plan at any time.
              </p>
            </div>
            <RadioGroup defaultValue="starter" className="gap-3">
              <div className="flex items-center gap-2">
                <RadioGroupItem value="starter" id="plan-starter" />
                <Label htmlFor="plan-starter">Starter · Free</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="pro" id="plan-pro" />
                <Label htmlFor="plan-pro">Professional · €12/month</Label>
              </div>
            </RadioGroup>
            <Button className="w-full">Continue</Button>
          </div>
        </Questionnaire>
      )

    case "radio-group":
      return (
        <RadioGroup defaultValue="comfortable" className="gap-3">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="comfortable" id="detail-comfortable" />
            <Label htmlFor="detail-comfortable">Comfortable</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="compact" id="detail-compact" />
            <Label htmlFor="detail-compact">Compact</Label>
          </div>
        </RadioGroup>
      )

    case "resizable":
      return (
        <ResizablePanelGroup
          orientation="horizontal"
          className="h-48 w-full max-w-lg overflow-hidden rounded-xl border"
        >
          <ResizablePanel defaultSize={50} minSize={20}>
            <div className="grid h-full place-items-center bg-muted/40 p-3 text-sm">
              Main panel
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50} minSize={20}>
            <div className="grid h-full place-items-center p-3 text-sm">
              Side panel
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      )

    case "scroll-area":
      return (
        <ScrollArea className="h-48 w-full max-w-sm rounded-xl border p-4">
          <div className="space-y-4">
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} className="border-b pb-3">
                <p className="text-sm font-medium">Activity item {index + 1}</p>
                <p className="text-xs text-muted-foreground">
                  A short description of this activity entry.
                </p>
              </div>
            ))}
          </div>
        </ScrollArea>
      )

    case "select":
      return (
        <Select defaultValue="personal">
          <SelectTrigger className="w-full max-w-xs">
            <SelectValue placeholder="Choose a workspace" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="personal">Personal workspace</SelectItem>
            <SelectItem value="team">Team workspace</SelectItem>
            <SelectItem value="client">Client workspace</SelectItem>
          </SelectContent>
        </Select>
      )

    case "separator":
      return (
        <div className="w-full max-w-sm space-y-3">
          <p className="text-sm">Account details</p>
          <Separator />
          <p className="text-sm text-muted-foreground">Security preferences</p>
        </div>
      )

    case "sheet":
      return (
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger render={<Button variant="outline" />}>
            Open sheet
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Notifications</SheetTitle>
              <SheetDescription>
                Choose which updates you want to receive.
              </SheetDescription>
            </SheetHeader>
            <div className="flex items-center justify-between px-6">
              <Label htmlFor="sheet-switch">Product updates</Label>
              <Switch id="sheet-switch" defaultChecked />
            </div>
          </SheetContent>
        </Sheet>
      )

    case "sidebar":
      return (
        <div className="flex h-56 w-full max-w-md overflow-hidden rounded-xl border">
          <div className="w-40 border-r bg-sidebar p-3">
            <p className="mb-3 text-xs font-semibold text-muted-foreground">
              WORKSPACE
            </p>
            <div className="space-y-1 text-sm">
              <div className="rounded-lg bg-sidebar-accent px-2 py-1.5">
                Overview
              </div>
              <div className="px-2 py-1.5 text-muted-foreground">Projects</div>
              <div className="px-2 py-1.5 text-muted-foreground">Settings</div>
            </div>
          </div>
          <div className="flex-1 p-4">
            <p className="text-sm font-medium">Overview</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Your workspace at a glance.
            </p>
          </div>
        </div>
      )

    case "skeleton":
      return (
        <div className="w-full max-w-sm space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton className="size-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <Skeleton className="h-28 w-full" />
        </div>
      )

    case "slider":
      return (
        <div className="w-full max-w-sm space-y-3">
          <div className="flex justify-between text-sm">
            <Label>Volume</Label>
            <span className="text-muted-foreground">{sliderValue[0]}%</span>
          </div>
          <Slider
            value={sliderValue}
            onValueChange={(value) =>
              setSliderValue(typeof value === "number" ? [value] : [...value])
            }
            max={100}
            step={1}
          />
        </div>
      )

    case "spinner":
      return (
        <div className="flex items-center gap-4">
          <Spinner className="size-5" />
          <Spinner className="size-7 text-primary" />
          <Spinner className="size-10 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Loading your workspace…
          </span>
        </div>
      )

    case "switch":
      return (
        <div className="flex w-full max-w-sm items-center justify-between">
          <Label htmlFor="detail-switch">Enable notifications</Label>
          <Switch
            id="detail-switch"
            checked={enabled}
            onCheckedChange={setEnabled}
          />
        </div>
      )

    case "table":
      return (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Members</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Website redesign</TableCell>
              <TableCell><Badge variant="secondary">Active</Badge></TableCell>
              <TableCell className="text-right">4</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Mobile app</TableCell>
              <TableCell><Badge variant="outline">Planning</Badge></TableCell>
              <TableCell className="text-right">2</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )

    case "tabs":
      return (
        <Tabs defaultValue="overview" className="w-full max-w-lg">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="py-4 text-sm text-muted-foreground">
            A summary of the current workspace.
          </TabsContent>
          <TabsContent value="activity" className="py-4 text-sm text-muted-foreground">
            Recent changes and activity.
          </TabsContent>
          <TabsContent value="settings" className="py-4 text-sm text-muted-foreground">
            Workspace preferences.
          </TabsContent>
        </Tabs>
      )

    case "textarea":
      return (
        <div className="grid w-full max-w-sm gap-2">
          <Label htmlFor="detail-textarea">Project notes</Label>
          <Textarea id="detail-textarea" placeholder="Add a few details..." rows={4} />
        </div>
      )

    case "toast":
      return (
        <div className="space-y-3">
          <Toaster />
          <Button
            onClick={() =>
              toast.add({
                title: "Changes saved",
                description: "Your project is up to date.",
                type: "success",
              })
            }
          >
            Show toast notification
          </Button>
          <p className="text-xs text-muted-foreground">
            Click to display a live notification.
          </p>
        </div>
      )

    case "toggle-group":
      return (
        <ToggleGroup
          value={selectedView}
          onValueChange={setSelectedView}
          variant="outline"
        >
          <ToggleGroupItem value="grid" aria-label="Grid view">Grid</ToggleGroupItem>
          <ToggleGroupItem value="list" aria-label="List view">List</ToggleGroupItem>
          <ToggleGroupItem value="compact" aria-label="Compact view">Compact</ToggleGroupItem>
        </ToggleGroup>
      )

    case "toggle":
      return (
        <Toggle
          pressed={checked}
          onPressedChange={setChecked}
          variant={checked ? "default" : "outline"}
        >
          <Check className="mr-2" />
          {checked ? "Saved" : "Save"}
        </Toggle>
      )

    case "tooltip":
      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>
              Hover or focus me
            </TooltipTrigger>
            <TooltipContent>Helpful context appears here.</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )

    case "trace":
      return (
        <Trace className="w-full max-w-md">
          <TraceCollapsible defaultOpen>
            <TraceCollapsibleTrigger>
              <TraceLine status="running">
                <TraceTitle>Build application</TraceTitle>
                <TraceDescription>2.4s</TraceDescription>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent>
              <div className="space-y-2 text-xs">
                <TraceLine>
                  <TraceTitle>Install dependencies</TraceTitle>
                  <TraceDescription>0.8s</TraceDescription>
                </TraceLine>
                <TraceLine>
                  <TraceTitle>Compile TypeScript</TraceTitle>
                  <TraceDescription>1.1s</TraceDescription>
                </TraceLine>
              </div>
            </TraceCollapsibleContent>
          </TraceCollapsible>
          <TraceLine>
            <TraceTitle>Deploy preview</TraceTitle>
            <Badge variant="secondary">Complete</Badge>
          </TraceLine>
        </Trace>
      )

    default:
      return (
        <Alert className="max-w-lg">
          <AlertTitle>Preview not found</AlertTitle>
          <AlertDescription>
            There is no preview registered for this component yet.
          </AlertDescription>
        </Alert>
      )
  }
}
type ComponentSidebarNavigationProps = {
  component: ComponentInfo
  components: ComponentInfo[]
  basePath: string
  componentQuery: string
  onComponentQueryChange: (value: string) => void
  onNavigate: (path: string) => void
}

function ComponentSidebarNavigation({
  component,
  components,
  basePath,
  componentQuery,
  onComponentQueryChange,
  onNavigate,
}: ComponentSidebarNavigationProps) {
  const { setOpenMobile } = useSidebar()

  const filteredComponents = components.filter((item) =>
    item.name.toLowerCase().includes(componentQuery.trim().toLowerCase())
  )

  const groupedComponents = filteredComponents.reduce<
    Record<string, ComponentInfo[]>
  >((groups, item) => {
    groups[item.category] ??= []
    groups[item.category].push(item)
    return groups
  }, {})

  return (
    <Sidebar collapsible="icon" className="top-14 h-[calc(100svh-3.5rem)]">
      <SidebarHeader>
        <div className="flex items-center justify-between px-2">
          <SidebarGroupLabel className="px-0 text-sm font-semibold text-sidebar-foreground">
            Components
          </SidebarGroupLabel>
          <Badge variant="secondary">{components.length}</Badge>
        </div>
        <SidebarInput
          value={componentQuery}
          onChange={(event) => onComponentQueryChange(event.target.value)}
          placeholder="Search components"
          aria-label="Search components"
        />
      </SidebarHeader>

      <SidebarContent>
        {Object.entries(groupedComponents)
          .sort(([first], [second]) => first.localeCompare(second))
          .map(([category, items]) => (
            <SidebarGroup key={category}>
              <SidebarGroupLabel>{category}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        render={
                          <a href={`${basePath}/components/${item.id}`} />
                        }
                        isActive={item.id === component.id}
                        tooltip={item.name}
                        onClick={(event) => {
                          event.preventDefault()
                          setOpenMobile(false)
                          onNavigate(`/components/${item.id}`)
                        }}
                      >
                        <span>{item.name}</span>
                        {item.beta ? <Badge variant="beta">Beta</Badge> : null}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        {filteredComponents.length === 0 ? (
          <p className="px-4 py-4 text-sm text-muted-foreground">
            No components found.
          </p>
        ) : null}
      </SidebarContent>
    </Sidebar>
  )
}

export default function ComponentDetail({
  component,
  components,
  onNavigate,
  basePath,
}: ComponentDetailProps) {
  const [componentQuery, setComponentQuery] = React.useState("")
  const description =
    componentDescriptions[component.id] ??
    categoryDescriptions[component.category] ??
    "A reusable interface building block from the Viora component library."

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SidebarProvider className="component-detail-sidebar-provider min-h-screen flex-col items-stretch">
        <SiteHeader
          basePath={basePath}
          onNavigate={onNavigate}
          showComponentSidebar
        />
        <div className="flex min-h-[calc(100svh-3.5rem)] flex-1 items-stretch">
          <ComponentSidebarNavigation
            component={component}
            components={components}
            basePath={basePath}
            componentQuery={componentQuery}
            onComponentQueryChange={setComponentQuery}
            onNavigate={onNavigate}
          />

        <SidebarInset className="min-w-0 bg-background">
          <main className="mx-auto w-full max-w-5xl space-y-10 px-5 py-9 sm:py-12">
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1 space-y-5">
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink
                        href={`${basePath}/`}
                        onClick={(event) => navigateBackWithTransition(event, onNavigate)}
                      >
                        Components
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>{component.name}</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                      {component.name}
                    </h1>
                    {component.beta ? <Badge variant="beta">Beta</Badge> : null}
                  </div>
                  {component.beta ? (
                    <Alert variant="default">
                      <AlertTitle>Beta component</AlertTitle>
                      <AlertDescription>
                        This component is currently in beta and may not be available in templates yet.
                      </AlertDescription>
                    </Alert>
                  ) : null}
                  <p className="max-w-2xl text-[16px] leading-6 text-muted-foreground">
                    {description}
                  </p>
                </div>
              </div>
            </div>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">
                    Preview
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Try the component and explore its behaviour.
                  </p>
                </div>
              </div>
              <div className="flex min-h-64 items-center justify-center rounded-2xl border bg-card p-6 sm:p-10">
                <div className="flex w-full items-center justify-center">
                  <ComponentPreview
                    id={component.id}
                    basePath={basePath}
                    onNavigate={onNavigate}
                  />
                </div>
              </div>
            </section>
          </main>
        </SidebarInset>
        </div>
      </SidebarProvider>
      <div className="mx-auto max-w-6xl px-5 pb-10">
        <SiteFooter />
      </div>
    </div>
  )
}

