import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { SupportedLang } from '../i18n'

type Props = {
  selected: SupportedLang
  onSelect: (lang: SupportedLang) => void
}

const options: { value: SupportedLang; label: string; native: string }[] = [
  { value: 'fr', label: 'Français', native: 'Français' },
  { value: 'en', label: 'English', native: 'English' },
  { value: 'wo', label: 'Wolof', native: 'Wolof' },
]

export default function LanguagePicker({ selected, onSelect }: Props) {
  return (
    <View style={styles.container}>
      {options.map((opt) => (
        <TouchableOpacity
          key={opt.value}
          style={[styles.button, selected === opt.value && styles.selected]}
          onPress={() => onSelect(opt.value)}
        >
          <Text style={[styles.label, selected === opt.value && styles.selectedLabel]}>
            {opt.native}
          </Text>
          <Text style={styles.subLabel}>{opt.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: { gap: 12, paddingHorizontal: 24 },
  button: {
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
  },
  selected: { borderColor: '#006241', backgroundColor: '#f0faf5' },
  label: { fontSize: 24, fontWeight: '700', color: '#333' },
  selectedLabel: { color: '#006241' },
  subLabel: { fontSize: 14, color: '#666', marginTop: 4 },
})
