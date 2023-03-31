<div align="center">
	<br>
	<h1>Lean Canvas - AI Generator</h1>
	<p>
		<b>✨ Generate a Lean Canvas for your business idea with the help of AI</b>
	</p>
	<br>
	<br>
</div>

This Lean Canvas generator utilizes OpenAI's large language models to automatically generate a Lean Canvas for your startup idea. Enter your idea and the generator will create a comprehensive Lean Canvas that outlines your business model, target market, value proposition, and more.

![Lean Canvas Generator - User Interface](./public/ui.png)

Try it here: https://leancanvas.dev

## How to run locally

```shell
git clone https://github.com/tobiasbueschel/lean-canvas-generator.git && cd lean-canvas-generator
npm
```

Create an `.env` file and add your OpenAI API key to it, which you can generate [here](https://beta.openai.com/account/api-keys).

```shell
OPENAI_API_KEY=${YOUR_API_KEY}
```

Now you can start the development server which will run the API and open the web application:

```shell
npm run dev
```

_This project was inspired by [sql-translator](https://github.com/whoiskatrin/sql-translator)!_

## License

This project is licensed under the [MIT license](./license).
