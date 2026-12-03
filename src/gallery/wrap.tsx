import { ProductSection } from "@/gallery/catalog"
import { ChromeStudio } from "@/gallery/chrome-studio"
import { DataTableSection } from "@/gallery/data-table"
import { AlertDeskSection } from "@/gallery/expansion"
import { FormsSection } from "@/gallery/forms"
import { LoginSection } from "@/gallery/login"
import { MarketPiecesSection } from "@/gallery/actions"
import { MetricStudio } from "@/gallery/metrics"
import {
  AlertDesigns,
  FormDesigns,
  LibraryMore,
  LoginCardDesigns,
  MarketMore,
  TableDesigns,
} from "@/gallery/studios"
import { ChromeSection, LibrariesSection } from "@/gallery/variety"

export function ProductPage() {
  return <MetricStudio legacy={<ProductSection />} />
}

export function FormsPage() {
  return <FormDesigns legacy={<FormsSection />} />
}

export function LoginPage() {
  return <LoginCardDesigns legacy={<LoginSection />} />
}

export function AlertsPage() {
  return <AlertDesigns legacy={<AlertDeskSection />} />
}

export function ChromePage() {
  return <ChromeStudio legacy={<ChromeSection />} />
}

export function TablePage() {
  return <TableDesigns legacy={<DataTableSection />} />
}

export function MarketPage() {
  return <MarketMore legacy={<MarketPiecesSection />} />
}

export function LibraryPage() {
  return <LibraryMore legacy={<LibrariesSection />} />
}
