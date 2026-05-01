import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Intern Assignment API",
      version: "1.0.0",
      description: "REST API with JWT authentication, role-based access, and task CRUD",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        RegisterRequest: {
          type: "object",
          required: ["name", "email", "password"],
          properties: {
            name: { type: "string", example: "Arjun Kumar" },
            email: { type: "string", example: "arjun@example.com" },
            password: { type: "string", example: "StrongPass123" },
          },
        },
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", example: "arjun@example.com" },
            password: { type: "string", example: "StrongPass123" },
          },
        },
        TaskRequest: {
          type: "object",
          required: ["title"],
          properties: {
            title: { type: "string", example: "Finish backend assignment" },
            description: { type: "string", example: "Complete auth and CRUD APIs" },
            status: { type: "string", enum: ["pending", "in_progress", "completed"] },
            priority: { type: "string", enum: ["low", "medium", "high"] },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerSpec = swaggerJSDoc(options);

