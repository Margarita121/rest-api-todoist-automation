import { createProject, createProjectWithoutName, updateProjectWithInvalidColor, deleteProject} from '../../steps/todoist/todoist.js'
import { generateTestData } from '../../utils/helpers.js'

before(async () => {
    await generateTestData()
})

it('Todoist negative test set', () => {
    describe(`Create project without name`, () => {
        createProjectWithoutName()
    })

    describe(`Update project with invalid color`, () => {
        createProject()
        updateProjectWithInvalidColor()
        deleteProject()
    })
})


