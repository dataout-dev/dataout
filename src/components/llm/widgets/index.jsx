import TokenizerExplorer from './TokenizerExplorer'
import EmbeddingSimilarityExplorer from './EmbeddingSimilarityExplorer'
import SamplingExplorer from './SamplingExplorer'

export const widgetRegistry = {
  'tokenizer-explorer': TokenizerExplorer,
  'embedding-similarity-explorer': EmbeddingSimilarityExplorer,
  'sampling-explorer': SamplingExplorer,
}
