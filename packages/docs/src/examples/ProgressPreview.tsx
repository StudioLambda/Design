import { Box, Progress } from '@studiolambda/design'

export function ProgressPreview() {
  return (
    <Box size="small">
      <Progress label="Importing contacts" value={0.6} />
    </Box>
  )
}
