/**
 * 프로젝트 버전 정보 중앙 관리
 * 모든 버전 관련 정보를 한 곳에서 관리하여 일관성 유지
 */

export const VERSION_INFO = {
	// 메이저 버전
	major: 2,
	// 마이너 버전
	minor: 3,
	// 패치 버전
	patch: 0,
	// 프리릴리즈 정보 (선택사항)
	prerelease: undefined as string | undefined,
	// 빌드 메타데이터 (선택사항)
	build: undefined as string | undefined,
} as const;

/**
 * 버전 문자열 생성
 */
export function getVersionString(): string {
	const { major, minor, patch, prerelease, build } = VERSION_INFO;

	let version = `${major}.${minor}.${patch}`;

	if (prerelease) {
		version += `-${prerelease}`;
	}

	if (build) {
		version += `+${build}`;
	}

	return version;
}

/**
 * 버전 정보 객체 반환
 */
export function getVersionInfo() {
	return {
		version: getVersionString(),
		major: VERSION_INFO.major,
		minor: VERSION_INFO.minor,
		patch: VERSION_INFO.patch,
		prerelease: VERSION_INFO.prerelease,
		build: VERSION_INFO.build,
	};
}

/**
 * 버전 비교를 위한 숫자 버전 반환
 */
export function getNumericVersion(): number {
	const { major, minor, patch } = VERSION_INFO;
	return major * 10000 + minor * 100 + patch;
}

/**
 * 버전 호환성 확인
 */
export function isCompatibleWith(requiredVersion: string): boolean {
	const current = getNumericVersion();
	const required = parseVersion(requiredVersion);
	return current >= required;
}

/**
 * 버전 문자열 파싱
 */
function parseVersion(version: string): number {
	const parts = version.split(".").map(Number);
	const [major = 0, minor = 0, patch = 0] = parts;
	return major * 10000 + minor * 100 + patch;
}
