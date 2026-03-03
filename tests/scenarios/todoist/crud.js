import { getProjects, createProject, updateProject, deleteProject} from '../../steps/todoist/todoist.js'
import { generateTestData } from '../../utils/helpers.js'

before(async () => {
    await generateTestData()
})

it('Todoist test set', () => {
    describe(`Create, update and delete project`, () => {
        createProject()
        getProjects()
        updateProject()
        deleteProject()
    })
})


