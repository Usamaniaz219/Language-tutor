type MockRouter = { push: jest.Mock; replace: jest.Mock; back: jest.Mock };

const mocked = jest.requireMock("expo-router") as {
  router: MockRouter;
  __state: { params: Record<string, string> };
};

export const router = mocked.router;

export function setParams(params: Record<string, string>) {
  mocked.__state.params = params;
}
