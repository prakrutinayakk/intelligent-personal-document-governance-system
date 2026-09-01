import React from 'react';
import { View, ViewStyle } from 'react-native';
import Svg, { Path, Circle, Rect, Line, G, ClipPath, Defs } from 'react-native-svg';

export type IconName =
  | 'shield'
  | 'lock'
  | 'unlock'
  | 'file'
  | 'pdf'
  | 'image'
  | 'search'
  | 'filter'
  | 'sort'
  | 'plus'
  | 'arrow'
  | 'back'
  | 'check'
  | 'warning'
  | 'error'
  | 'clock'
  | 'person'
  | 'people'
  | 'mail'
  | 'eye'
  | 'edit'
  | 'download'
  | 'share'
  | 'trash'
  | 'more'
  | 'close'
  | 'chevron'
  | 'calendar'
  | 'key'
  | 'upload'
  | 'menu'
  | 'grid'
  | 'list'
  | 'settings'
  | 'logout'
  | 'notification'
  | 'move';

interface VaultIconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

const stroke = (name: IconName): boolean => {
  const strokeIcons: IconName[] = [
    'search', 'filter', 'sort', 'back', 'edit', 'share',
    'download', 'upload', 'trash', 'chevron', 'arrow',
    'eye', 'lock', 'unlock', 'mail', 'calendar', 'clock',
    'shield', 'warning', 'move', 'grid', 'list', 'settings',
    'logout', 'notification',
  ];
  return strokeIcons.includes(name);
};

const renderIcon = (name: IconName, iconColor: string, iconSize: number): React.ReactElement => {
  const s = iconSize;
  const c = iconColor;
  const sw = Math.max(1.6, s * 0.075);
  const isStroke = stroke(name);

  switch (name) {
    case 'menu':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Line x1="3" y1="6" x2="21" y2="6" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
          <Line x1="3" y1="12" x2="21" y2="12" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
          <Line x1="3" y1="18" x2="21" y2="18" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
        </Svg>
      );
    case 'back':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M15 18L9 12L15 6" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'chevron':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M9 6L15 12L9 18" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'close':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Line x1="6" y1="6" x2="18" y2="18" stroke={c} strokeWidth={sw * 1.3} strokeLinecap="round" />
          <Line x1="18" y1="6" x2="6" y2="18" stroke={c} strokeWidth={sw * 1.3} strokeLinecap="round" />
        </Svg>
      );
    case 'check':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M5 13L9 17L19 7" stroke={c} strokeWidth={sw * 1.3} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'plus':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Line x1="12" y1="5" x2="12" y2="19" stroke={c} strokeWidth={sw * 1.3} strokeLinecap="round" />
          <Line x1="5" y1="12" x2="19" y2="12" stroke={c} strokeWidth={sw * 1.3} strokeLinecap="round" />
        </Svg>
      );
    case 'search':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx="11" cy="11" r="7" stroke={c} strokeWidth={sw * 1.2} />
          <Line x1="16.5" y1="16.5" x2="21" y2="21" stroke={c} strokeWidth={sw * 1.3} strokeLinecap="round" />
        </Svg>
      );
    case 'filter':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M3 5L21 5L14 13L14 20L10 18L10 13L3 5Z" stroke={c} strokeWidth={sw * 1.1} strokeLinejoin="round" />
        </Svg>
      );
    case 'sort':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M7 4L7 20M7 20L4 17M7 20L10 17" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M17 20L17 4M17 4L14 7M17 4L20 7" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'grid':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x="3" y="3" width="7" height="7" rx="1.5" stroke={c} strokeWidth={sw * 1.1} />
          <Rect x="14" y="3" width="7" height="7" rx="1.5" stroke={c} strokeWidth={sw * 1.1} />
          <Rect x="3" y="14" width="7" height="7" rx="1.5" stroke={c} strokeWidth={sw * 1.1} />
          <Rect x="14" y="14" width="7" height="7" rx="1.5" stroke={c} strokeWidth={sw * 1.1} />
        </Svg>
      );
    case 'list':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Line x1="8" y1="6" x2="21" y2="6" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
          <Line x1="8" y1="12" x2="21" y2="12" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
          <Line x1="8" y1="18" x2="21" y2="18" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
          <Circle cx="4" cy="6" r="1.2" fill={c} />
          <Circle cx="4" cy="12" r="1.2" fill={c} />
          <Circle cx="4" cy="18" r="1.2" fill={c} />
        </Svg>
      );
    case 'notification':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M13.7 21a2 2 0 0 1-3.4 0" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
        </Svg>
      );
    case 'person':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="8" r="4" stroke={c} strokeWidth={sw * 1.1} />
          <Path d="M4 20c0-4 4-6 8-6s8 2 8 6" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
        </Svg>
      );
    case 'people':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx="9" cy="8" r="3.2" stroke={c} strokeWidth={sw * 1.1} />
          <Path d="M3 19c0-3.5 3-5.5 6-5.5s6 2 6 5.5" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
          <Path d="M16 5.5a3 3 0 0 1 0 5.5M16 13.5c3 0 5 2 5 5" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
        </Svg>
      );
    case 'shield':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M12 3L5 6V12C5 16.5 8 20 12 21C16 20 19 16.5 19 12V6L12 3Z" stroke={c} strokeWidth={sw * 1.1} strokeLinejoin="round" />
          <Path d="M9 12L11 14L15 10" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'lock':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x="5" y="11" width="14" height="10" rx="2" stroke={c} strokeWidth={sw * 1.1} />
          <Path d="M8 11V8a4 4 0 0 1 8 0v3" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
          <Circle cx="12" cy="16" r="1.3" fill={c} />
        </Svg>
      );
    case 'unlock':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x="5" y="11" width="14" height="10" rx="2" stroke={c} strokeWidth={sw * 1.1} />
          <Path d="M8 11V8a4 4 0 0 1 7.5-2" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
          <Circle cx="12" cy="16" r="1.3" fill={c} />
        </Svg>
      );
    case 'eye':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" stroke={c} strokeWidth={sw * 1.1} strokeLinejoin="round" />
          <Circle cx="12" cy="12" r="3" stroke={c} strokeWidth={sw * 1.1} />
        </Svg>
      );
    case 'edit':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M16 4L20 8L8 20L4 21L5 17L16 4Z" stroke={c} strokeWidth={sw * 1.1} strokeLinejoin="round" />
          <Line x1="14" y1="6" x2="18" y2="10" stroke={c} strokeWidth={sw * 1.1} />
        </Svg>
      );
    case 'download':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M12 4L12 16M12 16L7 11M12 16L17 11" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="4" y1="20" x2="20" y2="20" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
        </Svg>
      );
    case 'upload':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M12 16L12 4M12 4L7 9M12 4L17 9" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="4" y1="20" x2="20" y2="20" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
        </Svg>
      );
    case 'share':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx="18" cy="5" r="3" stroke={c} strokeWidth={sw * 1.1} />
          <Circle cx="6" cy="12" r="3" stroke={c} strokeWidth={sw * 1.1} />
          <Circle cx="18" cy="19" r="3" stroke={c} strokeWidth={sw * 1.1} />
          <Line x1="8.5" y1="13.5" x2="15.5" y2="17.5" stroke={c} strokeWidth={sw * 1.1} />
          <Line x1="15.5" y1="6.5" x2="8.5" y2="10.5" stroke={c} strokeWidth={sw * 1.1} />
        </Svg>
      );
    case 'trash':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M4 7H20M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7L7 21h10l1-14" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="10" y1="11" x2="10" y2="17" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
          <Line x1="14" y1="11" x2="14" y2="17" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
        </Svg>
      );
    case 'move':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M5 9L5 5L9 5M5 5L12 12M19 5L12 12M19 5L19 9M19 5L15 5" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
          <Path d="M12 12L12 20M12 20L9 17M12 20L15 17" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'more':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx="5" cy="12" r="1.5" fill={c} />
          <Circle cx="12" cy="12" r="1.5" fill={c} />
          <Circle cx="19" cy="12" r="1.5" fill={c} />
        </Svg>
      );
    case 'mail':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x="3" y="5" width="18" height="14" rx="2" stroke={c} strokeWidth={sw * 1.1} />
          <Path d="M3 7L12 13L21 7" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'calendar':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x="4" y="5" width="16" height="16" rx="2" stroke={c} strokeWidth={sw * 1.1} />
          <Line x1="4" y1="10" x2="20" y2="10" stroke={c} strokeWidth={sw * 1.1} />
          <Line x1="9" y1="3" x2="9" y2="7" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
          <Line x1="15" y1="3" x2="15" y2="7" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
        </Svg>
      );
    case 'clock':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="9" stroke={c} strokeWidth={sw * 1.1} />
          <Path d="M12 7L12 12L15 14" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'key':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx="7" cy="15" r="4" stroke={c} strokeWidth={sw * 1.1} />
          <Path d="M10 12L20 4M17 4L20 4L20 7M16 8L19 5" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'settings':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="3" stroke={c} strokeWidth={sw * 1.1} />
          <Path d="M12 2L13.5 5L16.5 4.5L17 7.5L20 8L19 11L22 12L19 13L20 16L17 16.5L16.5 19.5L13.5 19L12 22L10.5 19L7.5 19.5L7 16.5L4 16L5 13L2 12L5 11L4 8L7 7.5L7.5 4.5L10.5 5L12 2Z" stroke={c} strokeWidth={sw * 0.9} strokeLinejoin="round" />
        </Svg>
      );
    case 'logout':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" />
          <Path d="M16 16L20 12L16 8M20 12L9 12" stroke={c} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    case 'warning':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M12 3L22 20H2L12 3Z" stroke={c} strokeWidth={sw * 1.1} strokeLinejoin="round" />
          <Line x1="12" y1="10" x2="12" y2="14" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
          <Circle cx="12" cy="17" r="0.8" fill={c} />
        </Svg>
      );
    case 'error':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Circle cx="12" cy="12" r="9" stroke={c} strokeWidth={sw * 1.1} />
          <Line x1="8.5" y1="8.5" x2="15.5" y2="15.5" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
          <Line x1="15.5" y1="8.5" x2="8.5" y2="15.5" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
        </Svg>
      );
    case 'file':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M6 3h8l4 4v14H6V3Z" stroke={c} strokeWidth={sw * 1.1} strokeLinejoin="round" />
          <Path d="M14 3v4h4" stroke={c} strokeWidth={sw * 1.1} strokeLinejoin="round" />
        </Svg>
      );
    case 'pdf':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Path d="M6 3h8l4 4v14H6V3Z" stroke={c} strokeWidth={sw * 1.1} strokeLinejoin="round" />
          <Path d="M14 3v4h4" stroke={c} strokeWidth={sw * 1.1} strokeLinejoin="round" />
          <Line x1="9" y1="12" x2="15" y2="12" stroke={c} strokeWidth={sw} strokeLinecap="round" />
          <Line x1="9" y1="15" x2="15" y2="15" stroke={c} strokeWidth={sw} strokeLinecap="round" />
          <Line x1="9" y1="18" x2="13" y2="18" stroke={c} strokeWidth={sw} strokeLinecap="round" />
        </Svg>
      );
    case 'image':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Rect x="4" y="5" width="16" height="14" rx="2" stroke={c} strokeWidth={sw * 1.1} />
          <Circle cx="9" cy="10" r="1.5" fill={c} />
          <Path d="M6 17L10 13L14 17L18 14L18 19H6V17Z" fill={c} fillOpacity={0.3} stroke={c} strokeWidth={sw * 0.9} strokeLinejoin="round" />
        </Svg>
      );
    case 'arrow':
      return (
        <Svg width={s} height={s} viewBox="0 0 24 24" fill="none">
          <Line x1="4" y1="12" x2="20" y2="12" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" />
          <Path d="M14 6L20 12L14 18" stroke={c} strokeWidth={sw * 1.2} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      );
    default:
      return <Svg width={s} height={s} viewBox="0 0 24 24" />;
  }
};

export const VaultIcon = ({
  name,
  size = 22,
  color = '#64748B',
  style,
}: VaultIconProps): React.ReactElement => (
  <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
    {renderIcon(name, color, size)}
  </View>
);

export default VaultIcon;
