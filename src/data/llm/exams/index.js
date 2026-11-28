import { promptingExam } from './prompting.js'
import { apiExam } from './api.js'
import { agentsExam } from './agents.js'

export const llmExams = {
  foundations: [],
  prompting: promptingExam,
  api: apiExam,
  agents: agentsExam,
}
