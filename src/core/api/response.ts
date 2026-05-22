import { NextResponse } from "next/server";

export type ApiOk<T> = {
  ok: true;
  data: T;
  meta?: Record<string, unknown>;
};

export type ApiErr = {
  ok: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export const ok = <T>(
  data: T,
  meta?: Record<string, unknown>,
  status = 200
) => {
  return NextResponse.json<ApiOk<T>>(
    {
      ok: true,
      data,
      ...(meta ? { meta } : {}),
    },
    { status }
  );
};

export const fail = (
  code: string,
  message: string,
  status = 400,
  details?: unknown
) => {
  return NextResponse.json<ApiErr>(
    {
      ok: false,
      error: {
        code,
        message,
        details,
      },
    },
    { status }
  );
};
