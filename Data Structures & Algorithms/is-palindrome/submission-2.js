class Solution {
    isPalindrome(s) {
        s = s.toLowerCase();

        let l = 0;
        let r = s.length - 1;

        while (l < r) {

            while (l < r && !/[a-z0-9]/.test(s[l])) {
                l++;
            }

            while (l < r && !/[a-z0-9]/.test(s[r])) {
                r--;
            }

            if (s[l] !== s[r]) {
                return false;
            }

            l++;
            r--;
        }

        return true;
    }
}