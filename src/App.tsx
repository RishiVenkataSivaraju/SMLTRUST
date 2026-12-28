import { Button } from '@astryxdesign/core/Button'
import { Center } from '@astryxdesign/core/Center'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'

// Placeholder that confirms the Astryx theme is wired up. Replace with the first real page.
function App() {
  return (
    <Center minHeight="100svh" padding={4}>
      <VStack as="main" gap={4} hAlign="center">
        <Heading level={1}>SMLTRUST</Heading>
        <Text color="secondary">Project setup is complete</Text>
        <Button label="Example button" variant="primary" />
      </VStack>
    </Center>
  )
}

export default App
