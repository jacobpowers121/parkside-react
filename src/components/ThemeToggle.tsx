import { useColorScheme } from '@mui/material/styles';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
// Import each icon from its own path (not `import { ... } from '@mui/icons-material'`)
// so the dev server doesn't have to load all ~2,000 icons.
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';

type Mode = 'light' | 'system' | 'dark';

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
            <ToggleButton value="light" sx={{ gap: 0.75 }}>
                <LightModeIcon fontSize="small" />
                Light
            </ToggleButton>
            <ToggleButton value="system" sx={{ gap: 0.75 }}>
                <SettingsBrightnessIcon fontSize="small" />
                System
            </ToggleButton>
            <ToggleButton value="dark" sx={{ gap: 0.75 }}>
                <DarkModeIcon fontSize="small" />
                Dark
            </ToggleButton>
        </ToggleButtonGroup>
    );
}

export default ThemeToggle;
