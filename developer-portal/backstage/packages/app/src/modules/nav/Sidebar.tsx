import {
  Sidebar,
  SidebarDivider,
  SidebarGroup,
  SidebarItem,
  SidebarScrollWrapper,
  SidebarSpace,
} from '@backstage/core-components';
import { NavContentBlueprint } from '@backstage/plugin-app-react';
import { SidebarLogo } from './SidebarLogo';
import MenuIcon from '@material-ui/icons/Menu';
import SearchIcon from '@material-ui/icons/Search';
import {
  SidebarSearchModal,
  searchTranslationRef,
} from '@backstage/plugin-search';
import { useTranslationRef } from '@backstage/frontend-plugin-api';
import { ThemeProvider, type Theme } from '@material-ui/core/styles';
import { UserSettingsSignInAvatar } from '@backstage/plugin-user-settings';
import { NotificationsSidebarItem } from '@backstage/plugin-notifications';

function NamedSearchModal() {
  const { t } = useTranslationRef(searchTranslationRef);
  const label = t('sidebarSearchModal.title');

  // In Material UI 4 the dialog role is on the paper inside the modal.
  return (
    <ThemeProvider
      theme={(theme: Theme) => ({
        ...theme,
        props: {
          ...theme.props,
          MuiDialog: {
            ...theme.props?.MuiDialog,
            PaperProps: {
              ...theme.props?.MuiDialog?.PaperProps,
              'aria-label': label,
            },
          },
        },
      })}
    >
      <SidebarSearchModal />
    </ThemeProvider>
  );
}

export const SidebarContent = NavContentBlueprint.make({
  params: {
    component: ({ navItems }) => {
      const nav = navItems.withComponent(item => (
        <SidebarItem icon={() => item.icon} to={item.href} text={item.title} />
      ));

      // These entries have dedicated controls below.
      nav.take('page:search');
      nav.take('page:notifications');

      return (
        <Sidebar>
          <SidebarLogo />
          <SidebarGroup label="Search" icon={<SearchIcon />} to="/search">
            <NamedSearchModal />
          </SidebarGroup>
          <SidebarDivider />
          <SidebarGroup label="Menu" icon={<MenuIcon />}>
            {nav.take('page:catalog')}
            {nav.take('page:scaffolder')}
            <SidebarDivider />
            <SidebarScrollWrapper>
              {nav.rest({ sortBy: 'title' })}
            </SidebarScrollWrapper>
          </SidebarGroup>
          <SidebarSpace />
          <SidebarDivider />
          <NotificationsSidebarItem />
          <SidebarDivider />
          <SidebarGroup
            label="Settings"
            icon={<UserSettingsSignInAvatar />}
            to="/settings"
          >
            {nav.take('page:app-visualizer')}
            {nav.take('page:user-settings')}
          </SidebarGroup>
        </Sidebar>
      );
    },
  },
});
