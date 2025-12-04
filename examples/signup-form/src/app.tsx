import { Component, signal, Mount } from "@mini/core";

export class App extends Component {
  count = signal(0);

  @Mount()
  onMount() {
    console.log("App mounted!");
  }

  handleSubmit(e: Event) {
    e.preventDefault();
    console.log(e);
  }

  render() {
    return (
      <div class="flex flex-col items-center justify-center max-w-lg mx-auto w-full rounded-2xl shadow-lg border border-slate-200 mt-10 p-8">
        <h1 class="text-4xl font-bold text-slate-800 mb-4 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text">
          Signup Form
        </h1>

        {/*  TODO */}
        {/*  handle form submit */}
        <form onSubmit={this.handleSubmit} class="w-full space-y-4">
          <div class="flex flex-col gap-1">
            <label for="email">Email:</label>

            <input
              type="email"
              id="email"
              class="text-sm h-11 rounded-sm border-slate-300 border outline-none px-2"
              autocomplete="email"
            />
          </div>

          <div class="flex flex-col gap-1">
            <label for="password">Password:</label>

            <input
              type="password"
              id="password"
              class="text-sm h-11 rounded-sm border-slate-300 border outline-none px-2"
            />
          </div>

          <button
            class="w-full cursor-pointer bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition shadow-md hover:shadow-lg active:scale-95"
            type="submit"
          >
            Submit
          </button>
        </form>
      </div>
    );
  }
}
