import { useColorScheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
// Import each icon from its own path (not `import { ... } from '@mui/icons-material'`)
// so the dev server doesn't have to load all ~2,000 icons.
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';

type Mode = 'light' | 'system' | 'dark';

const toggleSx = { gap: 0.75, px: 1.25 };
const labelSx = { display: { xs: 'none', md: 'inline' } };

// Lets the user pick light, dark, or "system" (follow the operating system setting).
// MUI's useColorScheme() switches the scheme and remembers the choice in localStorage for us.
function ThemeToggle() {
    const { mode, setMode } = useColorScheme();

    // `mode` is undefined for the very first render, before MUI has read the saved choice.
    if (!mode) return null;

    return (
        <ToggleButtonGroup
            value={mode}
            exclusive
            size="small"
            aria-label="Color theme"
            onChange={(_event, newMode: Mode | null) => {
                // Clicking the already-selected button gives null; ignore it so one is always selected.
                if (newMode) setMode(newMode);
            }}
        >
            {/* On phones, show only the icons (aria-label still names each button for screen readers). */}
            <ToggleButton value="light" aria-label="Light" sx={toggleSx}>
                <LightModeIcon fontSize="small" />
                <Box component="span" sx={labelSx}>Light</Box>
            </ToggleButton>
            <ToggleButton value="system" aria-label="System" sx={toggleSx}>
                <SettingsBrightnessIcon fontSize="small" />
                <Box component="span" sx={labelSx}>System</Box>
            </ToggleButton>
            <ToggleButton value="dark" aria-label="Dark" sx={toggleSx}>
                <DarkModeIcon fontSize="small" />
                <Box component="span" sx={labelSx}>Dark</Box>
            </ToggleButton>
        </ToggleButtonGroup>
    );
}

export default ThemeToggle;
