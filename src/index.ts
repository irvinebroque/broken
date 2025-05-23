export default {
	async fetch(request, env, ctx): Promise<Response> {
		return fetch('https://cloudflare.com');
	},
} satisfies ExportedHandler<Env>;
