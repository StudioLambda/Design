import {
  Avatar,
  Button,
  Header,
  Indicator,
  Menu,
  MenuItem,
  NavigationLink,
} from '@studiolambda/design'

interface NavigationProps {
  readonly view: string
  readonly late: number
}

export function Navigation({ view, late }: NavigationProps) {
  function toCurrent(id: string) {
    if (id === view) {
      return 'page'
    }

    return view.startsWith(`${id}/`) ? 'location' : undefined
  }

  return (
    <>
      <Header
        size="large"
        width="app"
        menu="Menu"
        brand={<a href="#today">Carena</a>}
        actions={
          <Button
            label="Your account"
            icon={<Avatar size="small" name="Ana Puig" src="/portrait.svg" aria-hidden />}
            popoverTarget="account"
            aria-haspopup="menu"
          />
        }>
        <NavigationLink href="#today" aria-current={toCurrent('today')}>
          Today
        </NavigationLink>
        <NavigationLink href="#arrivals" aria-current={toCurrent('arrivals')}>
          <Indicator count={late} label={`${late} late`}>
            Arrivals
          </Indicator>
        </NavigationLink>
        <NavigationLink href="#huts" aria-current={toCurrent('huts')}>
          Huts
        </NavigationLink>
      </Header>
      <Menu id="account" label="Your account">
        <MenuItem href="/examples/landing/">See the site</MenuItem>
        <MenuItem href="/examples/dashboard/code/">See the code</MenuItem>
      </Menu>
    </>
  )
}
