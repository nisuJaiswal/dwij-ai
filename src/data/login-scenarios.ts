export type LoginScenario = {
  name: string;
  username: string;
  password: string;
  expected:
    | { kind: 'products' }
    | { kind: 'error'; message: string };
};

const sharedPassword = 'secret_sauce';

export const loginScenarios: LoginScenario[] = [
  {
    name: 'standard user can open the product list',
    username: 'standard_user',
    password: sharedPassword,
    expected: { kind: 'products' },
  },
  {
    name: 'locked out user sees the locked-out error',
    username: 'locked_out_user',
    password: sharedPassword,
    expected: {
      kind: 'error',
      message: 'Epic sadface: Sorry, this user has been locked out.',
    },
  },
  {
    name: 'wrong password shows the invalid-credentials error',
    username: 'standard_user',
    password: 'wrong_password',
    expected: {
      kind: 'error',
      message:
        'Epic sadface: Username and password do not match any user in this service',
    },
  },
];
