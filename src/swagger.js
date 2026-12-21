const authFailure = {
    description: 'Authentication failed',
    content: {
        'application/json': {
            schema: {
                $ref: '#/components/schemas/Error'
            }
        }
    }
}

const badRequest = {
    description: 'Invalid request',
    content: {
        'application/json': {
            schema: {
                $ref: '#/components/schemas/Error'
            }
        }
    }
}

const swaggerDocument = {
    openapi: '3.0.3',
    info: {
        title: 'Task Manager API',
        version: '1.0.0',
        description: 'API for user accounts and task management.'
    },
    servers: [
        {
            url: '/',
            description: 'Current server'
        }
    ],
    tags: [
        { name: 'Users' },
        { name: 'Tasks' }
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT'
            }
        },
        schemas: {
            Error: {
                type: 'object',
                properties: {
                    error: { type: 'string' }
                }
            },
            User: {
                type: 'object',
                properties: {
                    _id: { type: 'string' },
                    name: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                    age: { type: 'integer', default: 0 },
                    createdAt: { type: 'string', format: 'date-time' },
                    updatedAt: { type: 'string', format: 'date-time' }
                }
            },
            UserCreate: {
                type: 'object',
                required: ['name', 'email', 'password'],
                properties: {
                    name: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                    password: { type: 'string', minLength: 7 },
                    age: { type: 'integer', minimum: 0 }
                }
            },
            UserLogin: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                    email: { type: 'string', format: 'email' },
                    password: { type: 'string' }
                }
            },
            UserUpdate: {
                type: 'object',
                minProperties: 1,
                properties: {
                    name: { type: 'string' },
                    email: { type: 'string', format: 'email' },
                    password: { type: 'string', minLength: 7 },
                    age: { type: 'integer', minimum: 0 }
                }
            },
            AuthResponse: {
                type: 'object',
                properties: {
                    user: { $ref: '#/components/schemas/User' },
                    token: { type: 'string' }
                }
            },
            Task: {
                type: 'object',
                properties: {
                    _id: { type: 'string' },
                    description: { type: 'string' },
                    completed: { type: 'boolean' },
                    owner: { type: 'string' },
                    createdAt: { type: 'string', format: 'date-time' },
                    updatedAt: { type: 'string', format: 'date-time' }
                }
            },
            TaskCreate: {
                type: 'object',
                required: ['description'],
                properties: {
                    description: { type: 'string' },
                    completed: { type: 'boolean', default: false }
                }
            },
            TaskUpdate: {
                type: 'object',
                minProperties: 1,
                properties: {
                    description: { type: 'string' },
                    completed: { type: 'boolean' }
                }
            }
        }
    },
    paths: {
        '/users': {
            post: {
                tags: ['Users'],
                summary: 'Create a user account',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UserCreate' }
                        }
                    }
                },
                responses: {
                    201: {
                        description: 'Account created',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/AuthResponse' }
                            }
                        }
                    },
                    400: badRequest
                }
            },
            get: {
                tags: ['Users'],
                summary: 'List all users',
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: 'User list',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'array',
                                    items: { $ref: '#/components/schemas/User' }
                                }
                            }
                        }
                    },
                    404: authFailure
                }
            }
        },
        '/users/login': {
            post: {
                tags: ['Users'],
                summary: 'Log in and receive a JWT',
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UserLogin' }
                        }
                    }
                },
                responses: {
                    200: {
                        description: 'Login successful',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/AuthResponse' }
                            }
                        }
                    },
                    400: { description: 'Invalid email or password' }
                }
            }
        },
        '/users/logout': {
            post: {
                tags: ['Users'],
                summary: 'Log out the current session',
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { description: 'Logged out' },
                    404: authFailure,
                    500: { description: 'Server error' }
                }
            }
        },
        '/users/logoutAll': {
            post: {
                tags: ['Users'],
                summary: 'Log out all sessions',
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { description: 'Logged out from all sessions' },
                    404: authFailure,
                    500: { description: 'Server error' }
                }
            }
        },
        '/users/me': {
            get: {
                tags: ['Users'],
                summary: 'Get the current user',
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: 'Current user',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/User' }
                            }
                        }
                    },
                    404: authFailure
                }
            },
            patch: {
                tags: ['Users'],
                summary: 'Update the current user',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UserUpdate' }
                        }
                    }
                },
                responses: {
                    200: {
                        description: 'User updated',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/User' }
                            }
                        }
                    },
                    400: badRequest,
                    404: authFailure
                }
            },
            delete: {
                tags: ['Users'],
                summary: 'Delete the current user',
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { description: 'User deleted' },
                    404: authFailure,
                    400: badRequest
                }
            }
        },
        '/users/me/avatar': {
            post: {
                tags: ['Users'],
                summary: 'Upload the current user avatar',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'multipart/form-data': {
                            schema: {
                                type: 'object',
                                required: ['avatar'],
                                properties: {
                                    avatar: { type: 'string', format: 'binary' }
                                }
                            }
                        }
                    }
                },
                responses: {
                    200: { description: 'Avatar uploaded' },
                    400: badRequest,
                    404: authFailure
                }
            },
            delete: {
                tags: ['Users'],
                summary: 'Delete the current user avatar',
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { description: 'Avatar deleted' },
                    404: authFailure
                }
            }
        },
        '/users/{id}/avatar': {
            get: {
                tags: ['Users'],
                summary: 'Get a user avatar',
                parameters: [
                    {
                        name: 'id',
                        in: 'path',
                        required: true,
                        schema: { type: 'string' }
                    }
                ],
                responses: {
                    200: {
                        description: 'PNG avatar',
                        content: {
                            'image/png': {
                                schema: { type: 'string', format: 'binary' }
                            }
                        }
                    },
                    400: { description: 'Avatar not found or invalid user ID' }
                }
            }
        },
        '/tasks': {
            post: {
                tags: ['Tasks'],
                summary: 'Create a task',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/TaskCreate' }
                        }
                    }
                },
                responses: {
                    201: {
                        description: 'Task created',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Task' }
                            }
                        }
                    },
                    400: badRequest,
                    404: authFailure
                }
            },
            get: {
                tags: ['Tasks'],
                summary: 'List the current user tasks',
                security: [{ bearerAuth: [] }],
                parameters: [
                    {
                        name: 'completed',
                        in: 'query',
                        schema: { type: 'boolean', default: false }
                    },
                    {
                        name: 'limit',
                        in: 'query',
                        schema: { type: 'integer', default: 10 }
                    },
                    {
                        name: 'page',
                        in: 'query',
                        schema: { type: 'integer', default: 1 }
                    },
                    {
                        name: 'sort',
                        in: 'query',
                        schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' }
                    }
                ],
                responses: {
                    200: {
                        description: 'Task list',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'array',
                                    items: { $ref: '#/components/schemas/Task' }
                                }
                            }
                        }
                    },
                    404: authFailure,
                    500: { description: 'Server error' }
                }
            }
        },
        '/tasks/{id}': {
            parameters: [
                {
                    name: 'id',
                    in: 'path',
                    required: true,
                    schema: { type: 'string' }
                }
            ],
            get: {
                tags: ['Tasks'],
                summary: 'Get a task',
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: 'Task',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Task' }
                            }
                        }
                    },
                    404: { description: 'Task not found or authentication failed' }
                }
            },
            patch: {
                tags: ['Tasks'],
                summary: 'Update a task',
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/TaskUpdate' }
                        }
                    }
                },
                responses: {
                    200: {
                        description: 'Task updated',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Task' }
                            }
                        }
                    },
                    400: badRequest,
                    404: { description: 'Task not found or authentication failed' }
                }
            },
            delete: {
                tags: ['Tasks'],
                summary: 'Delete a task',
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: 'Task deleted',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/Task' }
                            }
                        }
                    },
                    400: badRequest,
                    404: { description: 'Task not found or authentication failed' }
                }
            }
        }
    }
}

module.exports = swaggerDocument
