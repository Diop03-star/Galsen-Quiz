import React from 'react'
import { View, Text, ScrollView } from 'react-native'

type Props = { children: React.ReactNode }
type State = { hasError: boolean; error: Error | null }

export default class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#dc3545', marginBottom: 12 }}>Erreur</Text>
          <ScrollView>
            <Text style={{ fontSize: 14, color: '#333', fontFamily: 'monospace' }}>{this.state.error?.message}</Text>
          </ScrollView>
        </View>
      )
    }
    return this.props.children
  }
}
