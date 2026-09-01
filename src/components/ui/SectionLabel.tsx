import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  COLORS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/theme';

interface SectionLabelProps {
  children: React.ReactNode;
  action?: React.ReactNode;
}

const SectionLabel: React.FC<SectionLabelProps> = ({
  children,
  action,
}) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>
        {children}
      </Text>

      {action ? (
        <View style={styles.action}>
          {action}
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  label: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.bold,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },

  action: {
    marginLeft: SPACING.sm,
  },
});

export default SectionLabel;