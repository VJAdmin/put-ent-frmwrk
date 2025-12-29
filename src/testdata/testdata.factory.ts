import { faker } from '@faker-js/faker';

/**
 * Test Data Factory for generating random test data
 * Uses faker.js for realistic data generation
 */
export class TestDataFactory {
    /**
     * Generate random email
     */
    static generateEmail(): string {
        return faker.internet.email();
    }

    /**
     * Generate random password
     */
    static generatePassword(length: number = 12): string {
        return faker.internet.password({ length, memorable: false, pattern: /[A-Za-z0-9!@#$%]/ });
    }

    /**
     * Generate random first name
     */
    static generateFirstName(): string {
        return faker.person.firstName();
    }

    /**
     * Generate random last name
     */
    static generateLastName(): string {
        return faker.person.lastName();
    }

    /**
     * Generate random full name
     */
    static generateFullName(): string {
        return faker.person.fullName();
    }

    /**
     * Generate random phone number
     */
    static generatePhoneNumber(): string {
        return faker.phone.number();
    }

    /**
     * Generate random address
     */
    static generateAddress(): {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    } {
        return {
            street: faker.location.streetAddress(),
            city: faker.location.city(),
            state: faker.location.state(),
            zipCode: faker.location.zipCode(),
            country: faker.location.country(),
        };
    }

    /**
     * Generate random company name
     */
    static generateCompanyName(): string {
        return faker.company.name();
    }

    /**
     * Generate random URL
     */
    static generateUrl(): string {
        return faker.internet.url();
    }

    /**
     * Generate random UUID
     */
    static generateUuid(): string {
        return faker.string.uuid();
    }

    /**
     * Generate random date
     */
    static generateDate(options?: { past?: boolean; future?: boolean; years?: number }): Date {
        if (options?.past) {
            return faker.date.past({ years: options.years || 1 });
        } else if (options?.future) {
            return faker.date.future({ years: options.years || 1 });
        }
        return faker.date.recent();
    }

    /**
     * Generate random number
     */
    static generateNumber(min: number = 0, max: number = 100): number {
        return faker.number.int({ min, max });
    }

    /**
     * Generate random text
     */
    static generateText(sentences: number = 3): string {
        return faker.lorem.sentences(sentences);
    }

    /**
     * Generate random user object
     */
    static generateUser(): {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        phone: string;
    } {
        return {
            email: this.generateEmail(),
            password: this.generatePassword(),
            firstName: this.generateFirstName(),
            lastName: this.generateLastName(),
            phone: this.generatePhoneNumber(),
        };
    }
}

export default TestDataFactory;
