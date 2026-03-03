import projectRequestBody from '../../data/project/create_project.json' assert { type: 'json' }
import { faker } from '@faker-js/faker'

export async function generateCreateProjectRequestBody() {
    projectRequestBody.name = faker.string.alpha(12)
    projectRequestBody.color = "grey"
    projectRequestBody.is_favorite = false
    projectRequestBody.view_style = "list"
    
    global.executionVariables['projectName'] = projectRequestBody.name
    global.executionVariables['projectColor'] = projectRequestBody.color
    global.executionVariables['projectIsFavorite'] = projectRequestBody.is_favorite
    global.executionVariables['projectViewStyle'] = projectRequestBody.view_style
    
    return projectRequestBody
}

export async function generateUpdateProjectRequestBody() {
    projectRequestBody.name = faker.string.alpha(12)
    projectRequestBody.color = "blue"
    projectRequestBody.is_favorite = true
    projectRequestBody.view_style = "board"
    
    global.executionVariables['projectName'] = projectRequestBody.name
    global.executionVariables['projectColor'] = projectRequestBody.color
    global.executionVariables['projectIsFavorite'] = projectRequestBody.is_favorite
    global.executionVariables['projectViewStyle'] = projectRequestBody.view_style
    
    return projectRequestBody
}