type LoginTestCase = {
    id: string;
    title: string;
    username: string;
    password: string;
    expectedResult: string;
};

export const positiveLoginTestCases: LoginTestCase[] = [
    {
        id: "LOGIN-POS-001",
        title: "Login with valid credentials",
        username: "user@example.com",
        password: "ValidPassword123!",
        expectedResult: "User is authenticated and redirected to the dashboard.",
    },
    {
        id: "LOGIN-POS-002",
        title: "Login with trimmed username",
        username: " user@example.com ",
        password: "ValidPassword123!",
        expectedResult: "Whitespace is trimmed and the user logs in successfully.",
    },
    {
        id: "LOGIN-POS-003",
        title: "Login using keyboard submission",
        username: "user@example.com",
        password: "ValidPassword123!",
        expectedResult: "Pressing Enter submits the form and logs the user in.",
    },
];

export const negativeLoginTestCases: LoginTestCase[] = [
    {
        id: "LOGIN-NEG-001",
        title: "Reject an invalid password",
        username: "user@example.com",
        password: "WrongPassword",
        expectedResult: "A generic authentication error is shown and the user remains logged out.",
    },
    {
        id: "LOGIN-NEG-002",
        title: "Reject an unregistered username",
        username: "unknown@example.com",
        password: "ValidPassword123!",
        expectedResult: "A generic authentication error is shown and the user remains logged out.",
    },
    {
        id: "LOGIN-NEG-003",
        title: "Validate a blank username",
        username: "",
        password: "ValidPassword123!",
        expectedResult: "A required-field message is shown and no login request is sent.",
    },
    {
        id: "LOGIN-NEG-004",
        title: "Validate a blank password",
        username: "user@example.com",
        password: "",
        expectedResult: "A required-field message is shown and no login request is sent.",
    },
    {
        id: "LOGIN-NEG-005",
        title: "Reject an invalid username format",
        username: "not-an-email",
        password: "ValidPassword123!",
        expectedResult: "An invalid-format message is shown and no login request is sent.",
    },
    {
        id: "LOGIN-NEG-006",
        title: "Handle a locked account",
        username: "locked@example.com",
        password: "ValidPassword123!",
        expectedResult: "An account-locked message is shown and access is denied.",
    },
    {
        id: "LOGIN-NEG-007",
        title: "Handle repeated failed attempts",
        username: "user@example.com",
        password: "WrongPassword",
        expectedResult: "Rate limiting or a temporary lock is applied after the configured threshold.",
    },
    {
        id: "LOGIN-NEG-008",
        title: "Handle an unavailable authentication service",
        username: "user@example.com",
        password: "ValidPassword123!",
        expectedResult: "A clear retry message is shown without exposing internal error details.",
    },
];
