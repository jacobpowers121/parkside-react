import type { SvgIconProps } from '@mui/material/SvgIcon';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import CloudIcon from '@mui/icons-material/Cloud';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import FilterDramaIcon from '@mui/icons-material/FilterDrama';
import FoggyIcon from '@mui/icons-material/Foggy';
import GrainIcon from '@mui/icons-material/Grain';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import UmbrellaIcon from '@mui/icons-material/Umbrella';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

type WeatherIconProps = SvgIconProps & {
    code: number; // WMO weather code from Open-Meteo
};

// Picks an icon and color for a weather code. A component can be stored in a variable
// (`Icon`) and rendered as <Icon />, as long as the variable name starts with a capital letter.
function WeatherIcon({ code, sx, ...iconProps }: WeatherIconProps) {
    let Icon = CloudQueueIcon;
    let color = '#90a4ae';

    if (code <= 1) {
        Icon = WbSunnyIcon;
        color = '#f5a623';
    } else if (code === 2) {
        Icon = FilterDramaIcon;
        color = '#78909c';
    } else if (code === 3) {
        Icon = CloudIcon;
        color = '#90a4ae';
    } else if (code === 45 || code === 48) {
        Icon = FoggyIcon;
        color = '#90a4ae';
    } else if (code >= 51 && code <= 57) {
        Icon = GrainIcon;
        color = '#4f9be8';
    } else if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
        Icon = UmbrellaIcon;
        color = '#2f7fd8';
    } else if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
        Icon = AcUnitIcon;
        color = '#5ec4e8';
    } else if (code >= 95) {
        Icon = ThunderstormIcon;
        color = '#8e6ad8';
    }

    return <Icon {...iconProps} sx={{ color, ...sx }} />;
}

export default WeatherIcon;
