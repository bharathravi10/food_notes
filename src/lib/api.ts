export async function api<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });
  
    if (!res.ok) {
      const message = await res.text();
      throw new Error(message || "Something went wrong");
    }
  
    return res.json();
  }
  