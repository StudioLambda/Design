import { Accordion, AccordionItem, Grid, Link, Section, Text } from '@studiolambda/design'

const questions = [
  {
    question: 'How fit do I have to be?',
    answer:
      'Fit enough to walk for six hours, with breaks. The first day is the steepest of every walk, with 900 metres up.',
  },
  {
    question: 'Can I have a room of my own?',
    answer: 'In Pla d’Avets and La Pleta, yes. The others have dormitories of six to twelve.',
  },
  {
    question: 'What if I have to cancel?',
    answer: 'Up to two weeks before, you get everything back. After that, we keep the first night.',
  },
  {
    question: 'Can my dog come?',
    answer: 'On the path, yes. Only La Pleta has a place for dogs to sleep.',
  },
]

export function Questions() {
  return (
    <Grid id="questions" columns={{ base: 1, wide: '2:3' }} gap="huge">
      <Section
        titleSize="title"
        title="Before you ask"
        description={
          <>
            Anything else, <Link href="mailto:hello@carena.example">write to us</Link>.
          </>
        }
      />
      <Accordion>
        {questions.map(({ question, answer }) => (
          <AccordionItem key={question} summary={question}>
            <Text tone="soft">{answer}</Text>
          </AccordionItem>
        ))}
      </Accordion>
    </Grid>
  )
}
