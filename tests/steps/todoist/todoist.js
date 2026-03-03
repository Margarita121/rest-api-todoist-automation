import { request } from '../../utils/requests.js'
import { generateCreateProjectRequestBody, generateUpdateProjectRequestBody } from '../../utils/requestBodyGenerator/project.js'


export async function getProjects() {
    it('Get all projects', async function () {
        await request(this, 'GET', `/projects`, undefined, true, 
            {
                statusCode : 200,
                expectedValuesInArrayOfObjects: {
                    fields: [
                        {path: 'name', value: global.executionVariables['projectName']},
                        {path: 'is_favorite', value: global.executionVariables['projectIsFavorite']},
                        {path: 'view_style', value: global.executionVariables['projectViewStyle']}
                    ],
                    idKey: 'id',
                    value: global.executionVariables['projectId']
                }
            }
        )
    })
}

export async function createProject() {
    it('Create new Project', async function () {
        const requestBody = await generateCreateProjectRequestBody()
        await request(this, 'POST', '/projects', requestBody, true, 
            {
                statusCode : 200,
                expectedFields: ['id', 'name'],
                expectedValues: [
                                    {path: 'name', value: requestBody.name},
                                    {path: 'color', value: requestBody.color},
                                    {path: 'is_favorite', value: requestBody.is_favorite},
                                    {path: 'view_style', value: requestBody.view_style}
                                
                                ],
                executionVariables: [
                                    {path: 'id', name: 'projectId'}
                                ]
            }
        )
    })
}

export async function createProjectWithoutName() {
    it('Create new Project without name', async function () {
        const requestBody = await generateCreateProjectRequestBody()
        delete requestBody.name

        await request(this, 'POST', '/projects', requestBody, true, 
            {
                statusCode : 400,
                validateErrorText: 'Name must be provided for the project creation'
            }
        )
    })
}

export async function updateProject() {
    it('Update Project', async function () {
        const requestBody = await generateUpdateProjectRequestBody()
        await request(this, 'POST', `/projects/${global.executionVariables['projectId']}`, requestBody, true, 
            {
                statusCode : 200,
                expectedFields: ['id', 'name'],
                expectedValues: [
                    {path: 'name', value: requestBody.name},
                    {path: 'color', value: requestBody.color},
                    {path: 'is_favorite', value: requestBody.is_favorite},
                    {path: 'view_style', value: requestBody.view_style}
                
                ]
            }
        )
    })
}

export async function updateProjectWithInvalidColor() {
    it('Update Project with invalid color', async function () {
        let requestBody = await generateUpdateProjectRequestBody()
        requestBody.color = "invalid"
        await request(this, 'POST', `/projects/${global.executionVariables['projectId']}`, requestBody, true, 
            {
                statusCode : 400,
                validateErrorText: 'Color format is not valid'
            }
        )
    })
}

export async function deleteProject() {
    it('Delete project', async function () {
        await request(this, 'DELETE', `/projects/${global.executionVariables['projectId']}`, undefined, true, 
            {
                statusCode : 204                 
            }
        )
    })
}


