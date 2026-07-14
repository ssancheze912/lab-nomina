import {
  Squares2X2Icon,
  BanknotesIcon,
  DocumentTextIcon,
} from '@heroicons/react/20/solid'
import { PAYROLL_PERMISSIONS } from './permissions'

export interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  isCollapsible?: boolean
  requiredPermission?: string
  children?: NavItem[]
}

export const navigationItems: NavItem[] = [
  {
    id: 'maestros',
    label: 'Maestros',
    icon: <Squares2X2Icon className="size-4" />,
    isCollapsible: true,
    children: [
      {
        id: 'nomina',
        label: 'Nómina',
        icon: <BanknotesIcon className="size-4" />,
        isCollapsible: true,
        children: [
          {
            id: 'conceptos',
            label: 'Conceptos',
            icon: <DocumentTextIcon className="size-4" />,
            requiredPermission: PAYROLL_PERMISSIONS.CONCEPTS.READ,
          },
        ],
      },
    ],
  },
]

export function filterByPermissions(
  items: NavItem[],
  hasPermission: (p: string) => boolean,
): NavItem[] {
  return items
    .map((item) => {
      if (item.requiredPermission && !hasPermission(item.requiredPermission)) return null
      if (item.children) {
        const filtered = filterByPermissions(item.children, hasPermission)
        if (item.isCollapsible) return filtered.length > 0 ? { ...item, children: filtered } : null
        return { ...item, children: filtered }
      }
      return item
    })
    .filter(Boolean) as NavItem[]
}
