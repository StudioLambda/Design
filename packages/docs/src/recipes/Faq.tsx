import { Accordion, AccordionItem, Grid, Link, Section, Text } from '@studiolambda/design'

const questions = [
  {
    question: 'Can I bring my old tickets?',
    answer:
      'Yes. Upload a spreadsheet and match its columns once. Photos come along if they have a link.',
  },
  {
    question: 'Do my customers need an app?',
    answer: 'No. They get a text with a link, and see their repair in the browser.',
  },
  {
    question: 'Which label printers work?',
    answer: 'Any that your computer can print to. We have templates for 62 mm and 29 mm rolls.',
  },
  {
    question: 'What happens if I stop paying?',
    answer: 'You go back to Bench. Your tickets stay, and you can download them at any time.',
  },
]

export function Faq() {
  return (
    <Grid id="questions" columns={{ base: 1, wide: '2:3' }} gap={{ base: 'medium', wide: 'huge' }}>
      <Section
        title="Questions"
        description={
          <>
            Not here? <Link href="mailto:hello@mendry.example">Write to us</Link>, and a person
            answers.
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
