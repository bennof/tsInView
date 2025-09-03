


init: package.json 
	npm install


run:
	npm run dev

build:
	npm run build

git:
	git add .
	git commit 


package.json:
	npm create vite@latest . -- --template preact-ts
	npm install tailwindcss @tailwindcss/vite
	npm install -D @types/node
	@echo "3i\\nimport tailwindcss from '@tailwindcss/vite'\\n.\\nw\\nq\\n" | ed -s vite.config.ts
	@echo "%s/preact()/preact(), tailwindcss()/g\\nw\\nq\\n" | ed -s vite.config.ts
	@echo "0i\\n@import "tailwindcss";\\n.\\nw\\nq\\n" | ed -s ./src/index.css
	git init
