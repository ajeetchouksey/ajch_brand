import type { ButtonHTMLAttributes, ComponentType, ReactElement, ReactNode } from 'react';

export type Vertical = 'hub' | 'articles' | 'usecases' | 'labs' | 'exams' | 'roleprep' | 'compass' | 'spark' | 'deutsch';
export interface Link { label: string; href: string }
type El = ReactElement;

export function LinkProvider(p: { component: ComponentType<any>; children: ReactNode }): El;
export function Anchor(p: { href: string; className?: string; children?: ReactNode; [attr: string]: unknown }): El;
export function Page(p: { vertical?: Vertical; theme?: 'light' | 'dark'; className?: string; children: ReactNode }): El;
export function Button(p: { href?: string; tone?: 'quiet' | 'white' | 'line'; children: ReactNode } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>): El;
export function Art(p: { name: string; className?: string }): El;
export function Flow(p: { steps: boolean[]; className?: string }): El;
export function VerticalIcon(p: { vertical: Vertical }): El;
export function Brand(p: { href?: string; section?: string }): El;
export function Header(p: { home?: string; section?: string; links?: Link[]; current?: string }): El;

export interface HeroProps { title: string; lead: string; actions?: Link[]; note?: string }
export function Hero(p: HeroProps & { children?: ReactNode }): El;
export function Feature(p: { art?: string; flow?: boolean[]; code?: string[]; kicker?: string; title: string; text: string; action?: Link }): El;
export function Strip(p: { lead: string; href: string; tone?: 'date'; children: ReactNode }): El;
export function Section(p: { title: string; lead?: string; split?: boolean; id?: string; children: ReactNode }): El;

export interface ChooserOption { id: string; vertical: Vertical; label: string; kicker: string; title: string; text: string; action: Link; art?: string; flow?: boolean[] }
export function Chooser(p: { label: string; options: ChooserOption[]; onChoose?: (id: string) => void }): El;

export function Tiles(p: { children: ReactNode }): El;
export function Tile(p: { span?: number; vertical?: Vertical; title?: string; children: ReactNode }): El;
export function QuoteTile(p: { span?: number; vertical?: Vertical; quote: string; source: string; href: string }): El;
export function FlowLinks(p: { items: { href: string; title: string; flow: boolean[] }[] }): El;
export function PriceList(p: { items: { href: string; title: string; time: string; price: string; note?: string }[] }): El;
export function Rows(p: { items: { title: string; text?: string; note?: string; href?: string }[]; columns?: 1 | 2 }): El;
export interface Question { q: string; a: string }
export function Faq(p: { items: Question[] }): El;
export function Family(p: { items: { vertical: Vertical; name: string; text: string; href: string }[] }): El;

export interface QuizProps { title?: string; scenario?: string; question: string; options: string[]; correct: number; why: string }
export function Quiz(p: QuizProps & { onAnswer?: (right: boolean) => void }): El;
export interface AgentRunProps {
  title: string; label: string; steps: string[];
  decision: { title: string; text: string; options: { label: string; title: string; text: string }[]; next: Link };
}
export function AgentRun(p: AgentRunProps & { onDecide?: (label: string) => void }): El;
export function Check(p: { question: string; options: { id: string; label: ReactNode; title: string; text: string; due?: boolean; link?: Link }[]; onPick?: (id: string) => void }): El;
export function Closing(p: { title: string; action: Link }): El;
export function Footer(p: { children: ReactNode; links?: Link[] }): El;

export interface LandingContent {
  vertical: Vertical; hero: HeroProps; visual: ReactNode;
  detail: { title: string; lead?: string; id?: string; body: ReactNode };
  questions: Question[]; closing: { title: string; action: Link };
}
export function LandingPage(p: { page: LandingContent; header: ReactNode; footer: ReactNode; children?: ReactNode }): El;
