import { VersionGraph } from '@start9labs/start-sdk'
import { current } from './current'
import { v_10_0_0_1 } from './v10.0.0.1'

export const versionGraph = VersionGraph.of({
  current,
  other: [v_10_0_0_1],
})
