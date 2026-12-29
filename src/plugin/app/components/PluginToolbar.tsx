import * as React from 'react'
import { LassoSelectTool } from 'src/tldraw/tools/lasso-select-tool'
import {
	DefaultToolbar,
	DefaultToolbarContent,
	DefaultToolbarProps,
	TldrawUiMenuItem,
	useIsToolSelected,
	useTools,
} from 'tldraw'

/**
 * The toolbar for main tldraw file views: the lasso select tool followed by
 * tldraw's default toolbar content.
 *
 * Follows https://tldraw.dev/examples/lasso-select-tool and
 * https://tldraw.dev/examples/add-tool-to-toolbar — if the lasso tool item is
 * not registered, fall back to the default toolbar content only.
 */
export default function PluginToolbar(props: DefaultToolbarProps) {
	const tools = useTools()
	const lassoTool = tools[LassoSelectTool.id]
	const isLassoSelected = useIsToolSelected(lassoTool)
	return (
		<DefaultToolbar {...props}>
			{lassoTool && <TldrawUiMenuItem {...lassoTool} isSelected={isLassoSelected} />}
			<DefaultToolbarContent />
		</DefaultToolbar>
	)
}
