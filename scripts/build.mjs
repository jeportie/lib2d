// ************************************************************************** //
//                                                                            //
//                                                        :::      ::::::::   //
//   build.mjs                                          :+:      :+:    :+:   //
//                                                    +:+ +:+         +:+     //
//   By: jeportie <jeportie@42.fr>                  +#+  +:+       +#+        //
//                                                +#+#+#+#+#+   +#+           //
//   Created: 2025/08/24 19:42:34 by jeportie          #+#    #+#             //
//   Updated: 2025/08/24 19:42:53 by jeportie         ###   ########.fr       //
//                                                                            //
// ************************************************************************** //

import { build } from "esbuild";

await build({
    entryPoints: ["src/index.js"],
    outdir: "dist/cjs",
    outbase: "src",
    bundle: true,
    format: "cjs",
    platform: "neutral",
    target: "es2019",
    sourcemap: true,
    minify: false
});
