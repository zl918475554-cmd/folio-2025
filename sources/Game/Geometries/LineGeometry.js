import * as THREE from 'three/webgpu'

export class LineGeometry extends THREE.BufferGeometry
{
    constructor(points = [])
    {
        super()

        this.type = 'LineGeometry'

        this.parameters = {
            points
        }

        const count = points.length

        if(count < 2)
        {
            this.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(0), 3))
            this.setAttribute('direction', new THREE.Float32BufferAttribute(new Float32Array(0), 3))
            this.setAttribute('ratio', new THREE.Float32BufferAttribute(new Float32Array(0), 1))
            this.setIndex(new THREE.Uint16BufferAttribute(new Uint16Array(0), 1))
            return
        }
        
        const positions = new Float32Array(count * 3 * 2)
        const directions = new Float32Array(count * 3 * 2)
        const ratios = new Float32Array(count * 2)
        const indices = new Uint16Array((count - 1) * 2 * 3)
        
        let lastDirection = null
        
        for(let i = 0; i < count; i++)
        {
            const i2 = i * 2
            const i6 = i * 6

            const point = points[i]

            positions[i6 + 0] = point.x
            positions[i6 + 1] = point.y
            positions[i6 + 2] = point.z

            positions[i6 + 3] = point.x
            positions[i6 + 4] = point.y
            positions[i6 + 5] = point.z

            if(i < count - 1)
            {
                const nextPoint = points[i + 1]
                lastDirection = nextPoint.clone().sub(point).normalize()
            }

            const direction = lastDirection || new THREE.Vector3(0, 0, -1)

            directions[i6 + 0] = direction.x
            directions[i6 + 1] = direction.y
            directions[i6 + 2] = direction.z

            directions[i6 + 3] = direction.x
            directions[i6 + 4] = direction.y
            directions[i6 + 5] = direction.z

            const ratio = i / (count - 1)
            ratios[i2 + 0] = ratio
            ratios[i2 + 1] = ratio

            if(i < count - 1)
            {
                const indicesIndex = i * 6
                indices[indicesIndex + 0] = i2 + 2
                indices[indicesIndex + 1] = i2
                indices[indicesIndex + 2] = i2 + 1
                indices[indicesIndex + 3] = i2 + 1
                indices[indicesIndex + 4] = i2 + 3
                indices[indicesIndex + 5] = i2 + 2
            }
        }

        this.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
        this.setAttribute('direction', new THREE.Float32BufferAttribute(directions, 3))
        this.setAttribute('ratio', new THREE.Float32BufferAttribute(ratios, 1))
        this.setIndex(new THREE.Uint16BufferAttribute(indices, 1))
    }
}