export function canParticipateInPosts(isAdmin: boolean, isVerifiedStudent: boolean): boolean {
  return isAdmin || isVerifiedStudent;
}