import {
  Container,
  Grid,
  NavigationLink,
  Section,
  Separator,
  SidebarGroup,
  Stack,
  Text,
} from '@studiolambda/design'
import { parts } from 'docs:components/SiteHeader'
import { wholePage } from 'docs:recipes'
import { sites } from 'docs:sites'
import styles from './SiteFooter.module.css'

const repository = 'https://github.com/StudioLambda/Design'

/**
 * The links, by what they are for.
 */
const groups = [
  { label: 'Library', links: parts },
  { label: 'Examples', links: [...sites, wholePage] },
  {
    label: 'Project',
    links: [
      { title: 'GitHub', path: repository },
      { title: 'npm', path: 'https://www.npmjs.com/package/@studiolambda/design' },
      { title: 'Changelog', path: `${repository}/blob/main/CHANGELOG.md` },
      { title: 'License', path: `${repository}/blob/main/LICENSE` },
    ],
  },
]

/**
 * Renders the end of every page: what the site is, its parts, the example
 * pages and where the project lives. It follows the Footer recipe.
 */
export function SiteFooter() {
  return (
    <Container size="app" className={styles.root}>
      <Stack gap="huge">
        <Separator />
        <Grid columns={{ base: 1, wide: '1:2' }} gap="huge">
          <Section
            title="λ Design"
            titleSize="subhead"
            description="A quiet design system for React."
          />
          <Text as="div" size="small">
            <Grid columns={{ base: 2, medium: 3 }} gap="medium">
              {groups.map(({ label, links }) => (
                <SidebarGroup key={label} label={label}>
                  {links.map(({ title, path }) => (
                    <NavigationLink key={path} href={path}>
                      {title}
                    </NavigationLink>
                  ))}
                </SidebarGroup>
              ))}
            </Grid>
          </Text>
        </Grid>
        <Text size="caption" tone="soft">
          Free to use, under the MIT license.
        </Text>
      </Stack>
    </Container>
  )
}
