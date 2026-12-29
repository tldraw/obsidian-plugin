/**
 * Adapted from the official tldraw example:
 * https://tldraw.dev/examples/lasso-select-tool
 */
import {
	atom,
	pointInPolygon,
	polygonsIntersect,
	StateNode,
	TLPointerEventInfo,
	TLShape,
	VecModel,
} from 'tldraw'

export class LassoSelectTool extends StateNode {
	static override readonly id = 'lasso-select'
	static override initial = 'idle'

	static override children() {
		return [IdleState, LassoingState]
	}

	override onEnter() {
		this.editor.setCursor({ type: 'cross', rotation: 0 })
	}

	override onExit() {
		this.editor.setCursor({ type: 'default', rotation: 0 })
	}
}

export class IdleState extends StateNode {
	static override readonly id = 'idle'

	override onPointerDown(info: TLPointerEventInfo) {
		const { editor } = this

		editor.selectNone()
		this.parent.transition('lassoing', info)
	}
}

export class LassoingState extends StateNode {
	static override readonly id = 'lassoing'

	info = {} as TLPointerEventInfo

	markId = null as null | string

	points = atom<VecModel[]>('lasso points', [])

	override onEnter(info: TLPointerEventInfo) {
		this.points.set([])
		this.markId = null
		this.info = info

		this.startLasso()
	}

	private startLasso() {
		this.markId = this.editor.markHistoryStoppingPoint('lasso start')
	}

	override onPointerMove(): void {
		this.addPointToLasso()
	}

	private addPointToLasso() {
		const { inputs } = this.editor

		const { x, y, z } = inputs.getCurrentPagePoint().toFixed()
		const newPoint = { x, y, z }

		this.points.set([...this.points.get(), newPoint])
	}

	private getShapesInLasso() {
		const { editor } = this

		const shapes = editor.getCurrentPageRenderingShapesSorted()
		const lassoPoints = this.points.get()
		const shapesInLasso = shapes.filter((shape) => {
			return this.doesLassoFullyContainShape(lassoPoints, shape)
		})

		return shapesInLasso
	}

	private doesLassoFullyContainShape(lassoPoints: VecModel[], shape: TLShape): boolean {
		const { editor } = this

		const geometry = editor.getShapeGeometry(shape)
		const pageTransform = editor.getShapePageTransform(shape)
		const shapeVertices = pageTransform.applyToPoints(geometry.vertices)

		const allVerticesInside = shapeVertices.every((vertex) => {
			return pointInPolygon(vertex, lassoPoints)
		})

		if (!allVerticesInside) {
			return false
		}

		// All vertices can be inside the lasso while an edge still crosses it, e.g. a
		// wide shape inside a concave lasso. Reject those too.
		if (geometry.isClosed) {
			if (polygonsIntersect(shapeVertices, lassoPoints)) {
				return false
			}
		}

		return true
	}

	override onPointerUp(): void {
		this.complete()
	}

	override onComplete() {
		this.complete()
	}

	private complete() {
		const { editor } = this

		const shapesInLasso = this.getShapesInLasso()
		editor.setSelectedShapes(shapesInLasso)

		editor.setCurrentTool('select')
	}
}
