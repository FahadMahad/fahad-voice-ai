
const SUPABASE_URL = "HALKAN_GELI_API_URL";
const SUPABASE_KEY = "HALKAN_GELI_PUBLISHABLE_KEY";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const form = document.getElementById("registerForm");
const notice = document.getElementById("notice");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = form.elements["username"].value.trim();
  const email = form.elements["email"].value.trim();
  const password = form.elements["password"].value;

  notice.textContent = "Account-ka waa la diyaarinayaa...";

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { username }
    }
  });

  if (error) {
    notice.textContent = error.message;
    return;
  }

  if (data.session) {
    const { error: requestError } = await supabase
      .from("voice_requests")
      .insert({
        user_id: data.user.id,
        username,
        email,
        status: "pending"
      });

    if (requestError) {
      notice.textContent = requestError.message;
      return;
    }
  }

  notice.textContent =
    "Account waa la sameeyay. Hubi email-kaaga si aad u xaqiijiso.";
  form.reset();
});
