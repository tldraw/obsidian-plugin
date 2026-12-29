import React from 'react'
import { PLUGIN_ACTION_TOGGLE_ZOOM_LOCK } from 'src/plugin/actions/ui-overrides'
import { LassoSelectTool } from 'src/tldraw/tools/lasso-select-tool'
import {
	DefaultKeyboardShortcutsDialog,
	DefaultKeyboardShortcutsDialogContent,
	TldrawUiMenuActionItem,
	TldrawUiMenuGroup,
	TldrawUiMenuItem,
	TLUiKeyboardShortcutsDialogProps,
	useTools,
} from 'tldraw'

export default function PluginKeyboardShortcutsDialog(props: TLUiKeyboardShortcutsDialogProps) {
	const tools = useTools()
	const lassoTool = tools[LassoSelectTool.id]
	return (
		<DefaultKeyboardShortcutsDialog {...props}>
			<DefaultKeyboardShortcutsDialogContent />
			<TldrawUiMenuGroup
				id="other"
				label={{
					default: 'Other',
				}}
			>
				<TldrawUiMenuActionItem actionId={PLUGIN_ACTION_TOGGLE_ZOOM_LOCK} />
				{lassoTool && <TldrawUiMenuItem {...lassoTool} />}
			</TldrawUiMenuGroup>
		</DefaultKeyboardShortcutsDialog>
	)
}
