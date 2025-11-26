export interface AppConfig {
  name: string;
  logo: string;
  menuOptions: MenuOption[];
}

export interface MenuOption {
  label: string;
  path: string;
  active: boolean;
}
