import type { Certification } from '../../types/certification'
import { tecnologoAdso } from './tecnologoAdso'
import { formulacionProyectos } from './formulacionProyectos'
import { manejoEstres } from './manejoEstres'
import { cursoIntroductorio } from './cursoIntroductorio'

const certifications: readonly Certification[] = [
  tecnologoAdso,
  formulacionProyectos,
  manejoEstres,
  cursoIntroductorio,
]

export default certifications
