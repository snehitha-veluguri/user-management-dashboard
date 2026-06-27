import { render } from "@testing-library/react";
import UserTable from "./UserTable";

test("renders user table", () => {
  render(
    <UserTable
      users={[]}
      onEdit={() => {}}
      onDelete={() => {}}
    />
  );
});