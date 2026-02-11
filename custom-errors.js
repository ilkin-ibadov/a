class AppError extends Error {
    constructor(message) {
        super(message)
        this.name = this.constructor.name
    }
}

export class ValidationError extends AppError { }

export class AuthError extends AppError { }

export class PermissionError extends AppError { }

export class NotFoundError extends AppError { }